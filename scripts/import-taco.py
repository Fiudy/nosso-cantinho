"""Build a read-only catalogue from a pinned TACO CSV (NEPA/UNICAMP, 4th ed.)."""
import csv
import math
import sqlite3
import sys
import unicodedata
from pathlib import Path

FIELDS = {
    'kcal': 'energia_kcal', 'protein': 'proteina_g', 'carbs': 'carboidrato_g',
    'fat': 'lipideos_g', 'fiber': 'fibra_g', 'calcium': 'calcio_mg', 'sodium': 'sodio_mg',
    'iron': 'ferro_mg', 'vitaminC': 'vitamina_c_mg', 'potassium': 'potassio_mg',
    'magnesium': 'magnesio_mg', 'phosphorus': 'fosforo_mg', 'zinc': 'zinco_mg',
    'copper': 'cobre_mg', 'manganese': 'manganes_mg', 'cholesterol': 'colesterol_mg',
    'retinol': 'retinol_mcg', 'thiamine': 'tiamina_mg', 'riboflavin': 'riboflavina_mg',
    'pyridoxine': 'piridoxina_mg', 'niacin': 'niacina_mg',
}

def normalize(text):
    return ''.join(x for x in unicodedata.normalize('NFD', text.lower())
                   if unicodedata.category(x) != 'Mn')

def number(raw, field):
    if not raw:
        return None
    value = float(raw)
    # The upstream CSV encodes "Tr" as a sentinel. It is not a measured zero.
    if value == 0.00001:
        return None
    if field == "carbs" and -0.1 < value < 0:
        return None  # negative analytical remainder is not a nutritional measurement
    if not math.isfinite(value) or value < 0:
        raise ValueError(f'Invalid nutrient: {field}={value}')
    return round(value, 2) if field != 'kcal' else round(value)

def main(source, output):
    with Path(source).open(encoding='utf-8-sig', newline='') as f:
        rows = list(csv.DictReader(f))
    ids = {int(r['numero_alimento']) for r in rows}
    if len(rows) != 597 or ids != set(range(1, 598)) or len({r['categoria'] for r in rows}) != 15:
        raise ValueError('Unexpected source snapshot.')
    output = Path(output)
    output.parent.mkdir(parents=True, exist_ok=True)
    temp = output.with_name(output.name + '.tmp')
    if temp.exists():
        raise FileExistsError(str(temp))
    conn = sqlite3.connect(temp)
    try:
        with conn:
            columns = ','.join(f'{x} REAL' for x in FIELDS)
            conn.execute(f'CREATE TABLE food (id INTEGER PRIMARY KEY, name TEXT NOT NULL, category TEXT NOT NULL, search_name TEXT NOT NULL, {columns})')
            conn.executemany(
                'INSERT INTO food VALUES (' + ','.join('?' for _ in range(4 + len(FIELDS))) + ')',
                [(int(r['numero_alimento']), r['descricao'].strip(), r['categoria'].strip(), normalize(r['descricao']),
                  *(number(r[col], field) for field, col in FIELDS.items())) for r in rows],
            )
            conn.execute('CREATE INDEX food_category ON food(category)')
            conn.execute('PRAGMA user_version = 1')
        assert conn.execute('PRAGMA integrity_check').fetchall() == [('ok',)]
    finally:
        conn.close()
    temp.replace(output)

if __name__ == '__main__':
    main(*sys.argv[1:])
