#!/usr/bin/env python3
"""Export the published Minh Le daily articles and their assets to BinHorizon."""
import argparse
import html
import importlib.util
import json
import re
import shutil
from html.parser import HTMLParser
from pathlib import Path

LANGS = ('vi', 'en', 'zh', 'ru', 'ko')
ROOT = Path(__file__).resolve().parents[1]
ALLOWED_TAGS = {'figure', 'figcaption', 'strong', 'span', 'div', 'i', 'b', 'small'}
STYLE_KEYS = {'width', 'margin-left', 'background', 'grid-template-columns'}


class FigureParser(HTMLParser):
    def __init__(self, lang):
        super().__init__(convert_charrefs=True)
        self.lang, self.roots, self.stack = lang, [], []

    def handle_starttag(self, tag, attrs):
        if tag not in ALLOWED_TAGS:
            raise ValueError(f'Unexpected figure element {tag}')
        attrs = dict(attrs)
        node = {'tag': tag, 'children': []}
        if attrs.get('class'):
            node['className'] = attrs['class']
        if attrs.get('style'):
            style = {}
            for entry in attrs['style'].split(';'):
                if not entry.strip():
                    continue
                key, value = entry.split(':', 1)
                if key.strip() not in STYLE_KEYS or 'url(' in value.lower():
                    raise ValueError(f'Unexpected figure style {key}')
                key = re.sub(r'-([a-z])', lambda m: m[1].upper(), key.strip())
                style[key] = value.strip()
            node['style'] = style
        if f'data-{self.lang}' in attrs:
            node['children'] = [html.unescape(attrs[f'data-{self.lang}'])]
            node['translated'] = True
        (self.stack[-1]['children'] if self.stack else self.roots).append(node)
        self.stack.append(node)

    def handle_endtag(self, tag):
        if not self.stack or self.stack[-1]['tag'] != tag:
            raise ValueError(f'Unbalanced figure element {tag}')
        self.stack.pop()

    def handle_data(self, data):
        if self.stack and not self.stack[-1].get('translated'):
            self.stack[-1]['children'].append(data)


def main():
    parser = argparse.ArgumentParser()
    parser.add_argument('source', type=Path, help='Minh Le site directory')
    args = parser.parse_args()
    source = args.source.resolve()
    spec = importlib.util.spec_from_file_location('minh_le_builder', source / 'scripts/build_daily.py')
    builder = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(builder)
    assets = ROOT / 'frontend/public/minh-le'
    assets.mkdir(parents=True, exist_ok=True)

    def copy_asset(name):
        if not re.fullmatch(r'[a-z0-9-]+\.jpg', name):
            raise ValueError(f'Invalid asset {name}')
        shutil.copy2(source / 'dist/daily-assets' / name, assets / name)
        return '/minh-le/' + name

    def localized(values):
        if len(values) != len(LANGS):
            raise ValueError('Expected five translations')
        return dict(zip(LANGS, values))

    exported = []
    for path in sorted((source / 'content/daily').glob('*.json'), reverse=True):
        article = json.loads(path.read_text())
        slug = article['slug']
        if not re.fullmatch(r'[a-z0-9-]+', slug):
            raise ValueError(f'Invalid slug {slug}')
        if not (source / 'dist' / f'note-{slug}.html').is_file():
            raise ValueError(f'No published page for {slug}')
        blocks = []
        guide = article.get('guide')
        if guide:
            for kind, *values in guide:
                if kind in ('p', 'h2'):
                    blocks.append({'kind': kind, 'text': localized(values)})
                elif kind == 'img':
                    blocks.append({'kind': 'img', 'src': copy_asset(f'nhatrang-{values[0]}.jpg')})
                elif kind in ('bars', 'chart'):
                    markup = builder.bars(article['bars'][values[0]]) if kind == 'bars' else builder.chart(values[0])
                    figures = {}
                    for lang in LANGS:
                        figure = FigureParser(lang)
                        figure.feed(markup)
                        if figure.stack:
                            raise ValueError('Unclosed figure')
                        figures[lang] = figure.roots
                    blocks.append({'kind': 'figure', 'figures': figures})
                elif kind == 'calc':
                    blocks.append({'kind': 'calc'})
                else:
                    raise ValueError(f'Unknown block {kind}')
        else:
            blocks.extend({'kind': 'p', 'text': localized(list(row))}
                          for row in zip(*(article[lang][1:] for lang in LANGS), strict=True))
        exported.append({
            'slug': 'minh-le-' + slug, 'originalSlug': slug,
            'date': article.get('date', path.name[:10]),
            'title': localized([article[lang][0] for lang in LANGS]),
            'excerpt': localized([article[lang][1] for lang in LANGS]),
            'cover': copy_asset(slug + '.jpg'), 'alt': article['alt'],
            'blocks': blocks, 'refs': article.get('refs', []),
            'source': article.get('source') if article.get('show_source', path.name[:10] >= '2026-12-13') else None,
            'previous': article.get('previous'),
            'originalUrl': f'https://leminh.binhorizon.com/note-{slug}',
        })
    output = ROOT / 'frontend/src/lib/minh-le-articles.json'
    output.write_text(json.dumps(exported, ensure_ascii=False, indent=2) + '\n')
    index = [{k: a[k] for k in ('slug', 'date', 'title', 'excerpt', 'cover')} for a in exported]
    (output.parent / 'minh-le-index.json').write_text(json.dumps(index, ensure_ascii=False, indent=2) + '\n')
    print(f'Exported {len(exported)} articles to {output}')


if __name__ == '__main__':
    main()
