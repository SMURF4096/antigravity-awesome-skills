import json
from pathlib import Path
import shutil
import subprocess
import sys
import tempfile
import unittest

ROOT = Path(__file__).resolve().parents[3]
SKILLS = ROOT / 'skills'
GROUPS = json.loads((ROOT / 'docs/contributors/catalog-groups.json').read_text())


class CatalogGroups(unittest.TestCase):
    def test_retained_paths(self):
        for primary, children in GROUPS.items():
            for name in [primary, *children]:
                self.assertTrue((SKILLS / name / 'SKILL.md').is_file(), name)
            self.assertTrue(set(children).isdisjoint(GROUPS))

    def test_blender_standalone(self):
        cards = GROUPS['blender-supreme']
        self.assertEqual(len(cards), 48)
        with tempfile.TemporaryDirectory() as temp:
            bundle = Path(temp) / 'blender-supreme'
            shutil.copytree(SKILLS / bundle.name, bundle)
            router = [sys.executable, str(bundle / 'scripts/route.py'), '--isolated']
            results = subprocess.check_output([*router, *cards], text=True).splitlines()
            self.assertEqual(len(results), len(cards))
            for expected, line in zip(cards, results):
                name, source, path = line.split('\t')
                self.assertEqual((name, source), (expected, 'builtin'))
                self.assertEqual(Path(path).read_bytes(), (SKILLS / name / 'SKILL.md').read_bytes())
                self.assertEqual(Path(path).with_name('LICENSE').read_bytes(), (SKILLS / name / 'LICENSE').read_bytes())
            find = [*router, '--find', 'noir']
            self.assertIn('blender-noir-style\tbuiltin', subprocess.check_output(find, text=True))
            shutil.copytree(SKILLS / 'blender-noir-style', Path(temp) / 'blender-noir-style')
            self.assertIn('blender-noir-style\tsibling', subprocess.check_output(find, text=True))


if __name__ == '__main__':
    unittest.main()
