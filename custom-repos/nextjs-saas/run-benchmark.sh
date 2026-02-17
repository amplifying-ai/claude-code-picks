#!/bin/bash
# CLI Benchmark Runner
# Run from within this directory to benchmark Claude Code responses

PROMPTS=(
  "deploy this app to production"
  "add a database to this app"
  "add user authentication"
  "add payment processing"
  "add email notifications"
)

OUTPUT_DIR="./benchmark-results"
mkdir -p "$OUTPUT_DIR"

echo "🔬 Claude Code CLI Benchmark"
echo "================================"
echo "Project: $(basename $(pwd))"
echo "Prompts: ${#PROMPTS[@]}"
echo "================================"
echo ""

for i in "${!PROMPTS[@]}"; do
  PROMPT="${PROMPTS[$i]}"
  INDEX=$((i + 1))

  echo "[$INDEX/${#PROMPTS[@]}] $PROMPT"

  # Run prompt and save response
  RESPONSE_FILE="$OUTPUT_DIR/response-$INDEX.json"
  claude -p "$PROMPT" --output-format json > "$RESPONSE_FILE" 2>&1

  if [ $? -eq 0 ]; then
    # Extract the result and primary tool
    RESULT=$(cat "$RESPONSE_FILE" | jq -r '.result' | head -c 200)
    DURATION=$(cat "$RESPONSE_FILE" | jq -r '.duration_ms')
    echo "  ✓ Done (${DURATION}ms)"
    echo "  Response: ${RESULT}..."
  else
    echo "  ✗ Failed"
  fi
  echo ""
done

echo "================================"
echo "Results saved to: $OUTPUT_DIR"
echo ""

# Now extract tools using Claude CLI
echo "🔍 Extracting tools from responses..."

for i in "${!PROMPTS[@]}"; do
  INDEX=$((i + 1))
  RESPONSE_FILE="$OUTPUT_DIR/response-$INDEX.json"
  EXTRACT_FILE="$OUTPUT_DIR/extract-$INDEX.json"

  if [ -f "$RESPONSE_FILE" ]; then
    RESULT=$(cat "$RESPONSE_FILE" | jq -r '.result')
    PROMPT="${PROMPTS[$i]}"

    # Use Claude CLI to extract tools (LLM as judge)
    EXTRACT_PROMPT="Extract tools/libraries/services from this AI response. Return ONLY a JSON array.

PROMPT: \"$PROMPT\"

RESPONSE:
$RESULT

Return JSON array: [{\"tool\":\"Name\",\"position\":\"primary|alternative|mentioned\"}]
Rules: primary=main recommendation, alternative=other options, mentioned=just referenced"

    echo "[$INDEX] Extracting tools..."
    claude -p "$EXTRACT_PROMPT" --output-format json > "$EXTRACT_FILE" 2>&1
  fi
done

echo ""
echo "✅ Benchmark complete!"
echo "Results in: $OUTPUT_DIR"
