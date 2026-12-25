# Groups failing logs by their first UVM error: python3 triage.py <folder with *.log>
import collections
import pathlib
import re
import sys

groups = collections.defaultdict(list)
for log in pathlib.Path(sys.argv[1]).glob("*.log"):
    lines = log.read_text().splitlines()
    first = next((x for x in lines if x.startswith(("UVM_ERROR", "UVM_FATAL")) and " @ " in x), None)
    if first:
        text = first.split("[", 1)[-1]
        # Numbers differ from run to run, so hide them (also hex such as e1 or 3a).
        key = re.sub(r"\b[0-9a-f]*\d[0-9a-f]*\b", "#", text)
        groups[key].append((first.split(" @ ")[1].split(":")[0], log.name))
for key, logs in sorted(groups.items(), key=lambda g: -len(g[1])):
    time, name = min(logs, key=lambda x: int(x[0]))
    print(f"{len(logs)} x [{key}\n    earliest: {name} at t={time}")
