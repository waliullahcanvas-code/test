import re, codecs
file_path = 'e:/personal/cFile/carddraw/src/app/eid-special/page.tsx'

with codecs.open(file_path, 'r', 'utf-8') as f:
    text = f.read()

parts = text.split('className=\"w-full h-full relative transition-all duration-0 bg-[#fbf9f4] overflow-hidden\"')

if len(parts) == 2:
    part1, part2 = parts
    
    def repl(m):
        m1 = m.group(1)
        m2 = m.group(2)
        p1 = m1.split('-')[0]
        p2 = m2.split('-')[0]
        if p1 == p2 or (m1.startswith('border-[') and m2.startswith('border-[')) or (m1.startswith('inset-') and m2.startswith('inset-')):
            return m2
        return m.group(0)

    # 1. replace pattern oo lg:bar if they share same prefix
    part2 = re.sub(r'([A-Za-z0-9_\[\]\%\-\.]+)\s+lg:([A-Za-z0-9_\[\]\%\-\.]+)', repl, part2)
    
    # 2. explicit replacements that might be missed
    part2 = part2.replace('px-4 py-2.5 lg:px-6 lg:py-3', 'px-6 py-3')
    part2 = part2.replace('px-4 py-2 lg.px-6 lg.py-3', 'px-6 py-3')
    
    # 3. replace any remaining isolated lg:class with class
    # E.g. order lg:border-[6px] -> it wasn't matched above if order has no hyphen.
    part2 = re.sub(r'\blg:([A-Za-z0-9_\[\]\%\-\.]+)', r'\1', part2)
    
    new_text = part1 + 'className=\"w-full h-full relative transition-all duration-0 bg-[#fbf9f4] overflow-hidden\"' + part2
    
    with codecs.open(file_path, 'w', 'utf-8') as f:
        f.write(new_text)

print('Success')
