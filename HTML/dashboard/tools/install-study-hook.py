#!/usr/bin/env python3
"""Optional: install a pre-commit hook that rebuilds the staged Markdown catalog."""
from pathlib import Path
import subprocess
import sys

root = Path(__file__).resolve().parents[3]
def git(*args):
    return subprocess.check_output(['git','-C',str(root),*args],text=True).strip()
try:
    if Path(git('rev-parse','--show-toplevel')).resolve()!=root:
        raise RuntimeError('Run from the actual class_content repository.')
    target=Path(git('rev-parse','--git-path','hooks/pre-commit'))
    if not target.is_absolute(): target=root/target
    if target.exists():
        print('Existing pre-commit hook found. Not overwritten:',target)
        print('Add the following to the existing hook yourself:\npython HTML/dashboard/tools/build_study.py --staged || exit 1\ngit add -- HTML/dashboard/data/study-data.js || exit 1')
        sys.exit(1)
    target.parent.mkdir(parents=True,exist_ok=True)
    target.write_text('''#!/bin/sh
# SR Study: read only staged Markdown, never the unstaged working copies.
cd "$(git rev-parse --show-toplevel)" || exit 1
python HTML/dashboard/tools/build_study.py --staged || exit 1
git add -- HTML/dashboard/data/study-data.js || exit 1
''',encoding='utf-8',newline='\n')
    target.chmod(0o755)
    print('Installed:',target)
    print('Before committing, activate a Python environment with requirements-study.txt installed.')
except (subprocess.CalledProcessError,RuntimeError) as e:
    print(e,file=sys.stderr);sys.exit(1)
