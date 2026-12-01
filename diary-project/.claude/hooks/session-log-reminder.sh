#!/usr/bin/env bash
set -euo pipefail

input=$(cat)
session_id=$(printf '%s' "$input" | jq -r '.session_id // "unknown"')

jq -n --arg ctx "[session-log] session_id=${session_id}. 이번 응답을 마치기 직전에 session-log 스킬 규칙대로 docs/agent/ 세션 파일에 이번 턴을 기록함. plan mode면 보류하고 다음 일반 턴에 합쳐 기록함." '{hookSpecificOutput:{hookEventName:"UserPromptSubmit", additionalContext:$ctx}}'

exit 0
