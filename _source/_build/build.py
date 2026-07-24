import os, re

SOURCE = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
ROOT = os.path.dirname(SOURCE)  # site root, one level above _source/
PARTIALS = os.path.join(SOURCE, '_partials')
PAGES = os.path.join(SOURCE, '_pages')

def read(path):
    with open(path, 'r', encoding='utf-8') as f:
        return f.read()

NAVBAR = read(os.path.join(PARTIALS, 'navbar.html'))
FLOATING = read(os.path.join(PARTIALS, 'floating.html'))
FOOTER = read(os.path.join(PARTIALS, 'footer.html'))

HEAD_TEMPLATE = """<!DOCTYPE html>
<html lang="en" data-theme="light">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>{title}</title>
<meta name="description" content="{description}">
<link rel="icon" type="image/jpeg" href="assets/img/bros-logo.jpg">

<link rel="preconnect" href="https://fonts.googleapis.com">
<link href="https://fonts.googleapis.com/css2?family=Poppins:wght@500;600;700;800&family=Inter:wght@400;500;600;700&display=swap" rel="stylesheet">
<link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/css/bootstrap.min.css" rel="stylesheet">
<link href="https://cdn.jsdelivr.net/npm/aos@2.3.4/dist/aos.css" rel="stylesheet">
<link href="https://cdn.jsdelivr.net/npm/remixicon@4.9.1/fonts/remixicon.css" rel="stylesheet">
<link href="https://cdn.jsdelivr.net/npm/swiper@11/swiper-bundle.min.css" rel="stylesheet">
<link href="assets/css/global.css" rel="stylesheet">
<link href="assets/css/components.css" rel="stylesheet">
</head>
<body>
"""

FOOT_TEMPLATE = """
<script src="https://unpkg.com/lucide@latest"></script>
<script src="https://cdn.jsdelivr.net/npm/apexcharts"></script>
<script src="https://cdn.jsdelivr.net/npm/aos@2.3.4/dist/aos.js"></script>
<script src="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/js/bootstrap.bundle.min.js"></script>
<script src="https://cdn.jsdelivr.net/npm/swiper@11/swiper-bundle.min.js"></script>
<script src="assets/js/main.js"></script>
</body>
</html>
"""

def build_page(filename, title, description, body_file, include_footer=False):
    body = read(os.path.join(PAGES, body_file))
    html = HEAD_TEMPLATE.format(title=title, description=description)
    html += NAVBAR + "\n"
    html += body + "\n"
    if include_footer:
        html += FOOTER + "\n"
    html += FLOATING + "\n"
    html += FOOT_TEMPLATE
    out_path = os.path.join(ROOT, filename)
    with open(out_path, 'w', encoding='utf-8') as f:
        f.write(html)
    print("built", filename)

if __name__ == '__main__':
    import json
    with open(os.path.join(os.path.dirname(__file__), 'pages.json')) as f:
        pages = json.load(f)
    for p in pages:
        build_page(p['filename'], p['title'], p['description'], p['body_file'], p.get('footer', False))
