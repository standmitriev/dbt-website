#!/bin/bash

# Update Problem section colors
sed -i '' 's/bg-gray-50/bg-black\/30/g' components/Problem.tsx
sed -i '' 's/bg-white rounded/bg-black\/50 border border-gray-800 rounded/g' components/Problem.tsx
sed -i '' 's/text-red-600/text-orange-500 neon-orange/g' components/Problem.tsx
sed -i '' 's/bg-red-100/bg-orange-500\/10/g' components/Problem.tsx
sed -i '' 's/text-red-700/text-orange-400/g' components/Problem.tsx
sed -i '' 's/bg-red-50/bg-orange-500\/10/g' components/Problem.tsx
sed -i '' 's/from-red-500 to-red-600/from-orange-500 to-red-600/g' components/Problem.tsx
sed -i '' 's/border-red-500/neon-border-orange/g' components/Problem.tsx

# Update Solution section
sed -i '' 's/bg-white/bg-black\/30/g' components/Solution.tsx
sed -i '' 's/text-green-600/text-green-400 neon-green/g' components/Solution.tsx
sed -i '' 's/bg-green-100/bg-green-500\/10/g' components/Solution.tsx
sed -i '' 's/text-green-600/text-green-400/g' components/Solution.tsx

# Update Features section
sed -i '' 's/bg-gray-50/bg-black\/30/g' components/Features.tsx
sed -i '' 's/bg-white rounded/bg-black\/50 border border-gray-800 rounded/g' components/Features.tsx
sed -i '' 's/text-blue-600/text-green-400 neon-green/g' components/Features.tsx

echo "Colors updated!"
