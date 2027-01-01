#!/usr/bin/env python3
"""Build The_Last_Ticket_Director.html from the original source plus the
workflow-template patch. Usage:
  python3 apply_workflow_patch.py <source.html> <workflow_patch.js> <output.html>
"""
import sys

PICKERS = '''<div class="workflow-picks">
<div><label for="env">Template</label><select id="env" aria-label="Workflow template"><option value="train">Train ride · Solo commuter</option><option value="beach">Beach holiday · Carefree traveler</option><option value="city">Neon dance party · Club dancer</option><option value="classroom">College days · Notebook student</option></select></div>
<div><label for="character">Character</label><select id="character" aria-label="Character override"><option value="auto">Auto</option><option value="commuter">Commuter</option><option value="vacationer">Vacationer</option><option value="dancer">Dancer</option><option value="student">Student</option></select></div>
<div><label for="motion">Movement</label><select id="motion" aria-label="Movement override"><option value="auto">Auto</option><option value="window_gaze">Window Gaze</option><option value="breeze_stroll">Breeze Stroll</option><option value="beat_groove">Beat Groove</option><option value="desk_nod">Desk Nod</option></select></div>
</div>
'''

CSS = '''
.workflow-picks{display:grid;gap:8px;margin:12px 0}
.workflow-picks>div{display:flex;gap:10px;align-items:center}
.workflow-picks label{min-width:76px;font-size:13px;color:#c2c8d6;font-weight:600}
.workflow-picks select{flex:1;min-width:0;padding:9px 10px;background:#1d212c;color:#fff;border:1px solid #3a4050;border-radius:8px}
@media(max-width:390px){.workflow-picks label{min-width:62px;font-size:12px}.workflow-picks select{padding:8px;font-size:13px}}
'''


def build(source, patch):
    if 'WORKFLOW_TEMPLATES' in source:
        return source
    anchor = '<div id="syncpanel" hidden>'
    assert source.count(anchor) == 1, 'syncpanel anchor not found'
    out = source.replace(anchor, PICKERS + anchor, 1)
    assert out.count('</style>') == 1, 'style anchor not found'
    out = out.replace('</style>', CSS + '</style>', 1)
    tail = "loadTrack(bundled,'')\n"
    assert out.count(tail) == 1, 'loadTrack anchor not found'
    out = out.replace(tail, patch + '\n' + tail, 1)
    i = source.index("const encodedSong='") + len("const encodedSong='")
    j = source.index("'", i)
    assert ("const encodedSong='" + source[i:j] + "'") in out, 'embedded MP3 changed'
    return out


def main():
    if len(sys.argv) != 4:
        print(__doc__)
        sys.exit(2)
    source_path, patch_path, out_path = sys.argv[1:4]
    with open(source_path, encoding='utf-8') as f:
        source = f.read()
    with open(patch_path, encoding='utf-8') as f:
        patch = f.read()
    result = build(source, patch)
    with open(out_path, 'w', encoding='utf-8') as f:
        f.write(result)
    print('Wrote', out_path, len(result), 'chars')


if __name__ == '__main__':
    main()
