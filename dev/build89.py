"""Build Daily Practice V9.0: the V8.8 page (dev/build87.py) plus the V8.9 reading layer and V9.0 writing ladder.
Run from the repo root:  python3 dev/build89.py   (writes index.html)"""
import pathlib, subprocess, sys, tempfile
d = pathlib.Path(__file__).parent
tmp = pathlib.Path(tempfile.mkdtemp()) / 'v88.html'
subprocess.run([sys.executable, str(d / 'build87.py'), str(tmp)], check=True)
out = tmp.read_text()

def rep(a, b, count=1):
    global out
    n = out.count(a)
    assert n == count, (a[:80], n)
    out = out.replace(a, b)

# restoring a backup runs the same one-time moves as opening the app
rep("      DB = d; me = DB.students[0] || null; save();", "      DB = d; try{ migrate(); }catch(e){} me = DB.students[0] || null; save();")
# the Write together intro fits the paragraph step at D levels
# tall writing pads for paragraphs: about 52px per line
rep("padCard(it, 150)", "padCard(it, (it.rows || 2) > 2 ? it.rows * 52 : 150)")
# no fake "Here is the word ___." clue when there is no real sentence for a word
rep("  if(!sentence || !new RegExp('\\\\b'+w+'\\\\b','i').test(sentence)) return '';", "  if(!sentence || /^Here is the word /.test(sentence) || !new RegExp('\\\\b'+w+'\\\\b','i').test(sentence)) return '';")
# a hidden passage marker keeps a Read & prove sheet grouped with its story without showing the text twice
rep("        const p = document.createElement('div'); p.className = 'passage';", "        const p = document.createElement('div'); p.className = 'passage' + (it.v98hide ? ' v98hide' : '');")
# wide stacked problems (4+ digits) get fewer columns so nothing runs off the screen
rep("    const g = document.createElement('div'); g.className = 'grid';", "    const g = document.createElement('div'); g.className = 'grid'; if(sheet.items.some(it => it.kind === 'math' && (String(it.top).length >= 4 || String(it.a).length >= 5))) g.classList.add('wide');")
# integers: a negative answer's distractor is its opposite, never "--4"
rep("opts=shuffle([x[1],'-'+x[1],String(i)])", "opts=shuffle([...new Set([x[1],x[1].startsWith('-')?x[1].slice(1):'-'+x[1],String(i+10)])])")
# version
rep("row('perDayEngRow', [1,2,3,4,5,6], v87PerDay('english'), n => me.perDayEng = n);", "row('perDayEngRow', [1,2,3,4,5,6], v87PerDay('english'), n => { me.perDayEng = n; me.perDayEngSet = 1; });")
rep('Daily Practice — V8.8', 'Daily Practice — V11.6')
rep('Daily Practice V8.8', 'Daily Practice V11.6')

# steady reading pace: 4 good days over at least 3 days apart (age 6–7 by default)
rep("  const passesNeeded = (earlyLearner && isEarlyNumber) ? 4 : 3;\n  const spanNeeded = (earlyLearner && isEarlyNumber) ? 3 : 2;",
    "  const v89slow = (sheet.subject === 'english' && typeof v89steady === 'function' && v89steady()) || (sheet.subject === 'math' && typeof v94mathSteady === 'function' && v94mathSteady());\n"
    "  const passesNeeded = ((earlyLearner && isEarlyNumber) || v89slow) ? 4 : 3;\n"
    "  const spanNeeded = ((earlyLearner && isEarlyNumber) || v89slow) ? 3 : 2;")

# progress report: grade estimate and pace come from her level sheets, not Read & prove
rep("  const hist = (me.history||[]).filter(h=>h.subject===subject);\n  const ladderList = ladder(subject);",
    "  const hist = (me.history||[]).filter(h=>h.subject===subject && !h.reading && !h.v90old);\n  const ladderList = ladder(subject);")

# last 20 sheets: label Read & prove sheets plainly
rep("(h.subject==='math'?'Math ':'Read ')+h.level+'</td><td>'+h.score+'/'+h.total+'</td><td>'+\n      mmss(h.secs)+'</td><td><span class=\"pill '+(h.mastered?'y':'n')+'\">'+(h.mastered?'✓':'repeat')+'</span></td></tr>');",
    "(h.reading ? 'Read &amp; prove' : (h.subject==='math'?'Math ':'Read ')+h.level)+'</td><td>'+h.score+'/'+h.total+'</td><td>'+\n      mmss(h.secs)+'</td><td>'+(h.reading ? '<span class=\"pill y\">📖</span>' : '<span class=\"pill '+(h.mastered?'y':'n')+'\">'+(h.mastered?'✓':'repeat')+'</span>')+'</td></tr>');")

# daily amount hint
rep("'Moving up still takes 3 good days on a level, so fewer sheets does not slow her down — it just takes the grind out. ' +",
    "'Moving up still takes 3 good days on a level (4 for reading at the steady pace), so fewer sheets does not slow her down — it just takes the grind out. ' +")
rep("advances only after strong first-try accuracy is repeated across 3 different days",
    "advances only after strong first-try accuracy is repeated across 3 different days (4 for reading at the steady pace)")

# weekly reward: today counts as soon as it is complete (it was skipped until noon)
rep("if(d>new Date()) break;", "if(dayKey(d) > dayKey()) break;")

# V9.4: grade-level cap (ladder ends at the cap for finish), and passes from before the V9.4 move don't count
rep("  const list = ladder(sheet.subject);\n  const i = list.findIndex(l=>l.id===sheet.level);\n  const same = me.history.filter(h=>h.subject===sheet.subject && h.level===sheet.level);",
    "  const list = typeof v94cap === 'function' ? v94cap(sheet.subject, ladder(sheet.subject), sheet.level) : ladder(sheet.subject);\n  const i = list.findIndex(l=>l.id===sheet.level);\n  const same = me.history.filter(h=>h.subject===sheet.subject && h.level===sheet.level && !h.v94old);")

# V9.5: stage tests with many small steps take 1 item per level so every step gets tested
rep("    levels.forEach(L=>{ try { L.build(2).forEach(it=>items.push(Object.assign({lv:L.id}, it))); } catch(e){} });",
    "    levels.forEach(L=>{ try { L.build(levels.length > 10 ? 1 : 2).forEach(it=>items.push(Object.assign({lv:L.id}, it))); } catch(e){} });")

tail = ('<style>\n' + (d / 'v89.css').read_text() + '</style>\n<script>\n' +
        (d / 'v89-stories.js').read_text() + '\n' + (d / 'v90-content.js').read_text() + '\n' +
        (d / 'v89.js').read_text() + '\n' + (d / 'v90.js').read_text() + '\n' +
        (d / 'v94-answers.js').read_text() + '\n' + (d / 'v94.js').read_text() + '\n' +
        (d / 'v95-phonics.js').read_text() + '\n' + (d / 'v95.js').read_text() + '\n' +
        (d / 'v96-math.js').read_text() + '\n' + (d / 'v97-phonics.js').read_text() + '\n' +
        (d / 'v98-passages.js').read_text() + '\n' + (d / 'v98-reading.js').read_text() + '\n' + (d / 'v98-early.js').read_text() + '\n' + (d / 'v99-math.js').read_text() + '\n' + (d / 'v99b-math.js').read_text() + '\n' + (d / 'v100-passages.js').read_text() + '\n' + (d / 'v100b-passages.js').read_text() + '\n' + (d / 'v100c-passages.js').read_text() + '\n' + (d / 'v109-passages.js').read_text() + '\n' + (d / 'v114-passages.js').read_text() + '\n' + (d / 'v100-reading.js').read_text() + '\n' + (d / 'v106-passages.js').read_text() + '\n' + (d / 'v111-passages.js').read_text() + '\n' + (d / 'v106-reading.js').read_text() + '\n' + (d / 'v114-reading.js').read_text() + '\n' + (d / 'v101-math.js').read_text() + '\n' + (d / 'v102-math.js').read_text() + '\n' + (d / 'v104-math.js').read_text() + '\n' + (d / 'v105-math.js').read_text() + '\n' + (d / 'v107-math.js').read_text() + '\n' + (d / 'v108-math.js').read_text() + '\n' + (d / 'v110-math.js').read_text() + '\n' + (d / 'v111-math.js').read_text() + '\n' + (d / 'v112-math.js').read_text() + '\n' + (d / 'v113-math.js').read_text() + '\n' + (d / 'v116-overrides.js').read_text() + '\n' + (d / 'v116-care.js').read_text() + '\n</script>\n')
assert out.count('</body>') == 1
out = out.replace('</body>', tail + '</body>')
dest = pathlib.Path(sys.argv[1]) if len(sys.argv) > 1 else d.parent / 'index.html'
dest.write_text(out)
print('built', len(out))
