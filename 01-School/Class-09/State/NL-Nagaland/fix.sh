cd "$HOME/mnt/Syllabus research/01-School/Class-09/State/NL-Nagaland/Notes"
for f in "$@"; do n=$(grep -c '^> \*\*🧠' $f); sed -i "s/^mnemonic_count: .*/mnemonic_count: $n/" $f; echo "$f $n $(wc -w <$f)"; done
