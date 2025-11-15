#!/bin/bash

# Update CallToAction
sed -i '' 's/bg-gradient-to-br from-purple-600 to-blue-600/bg-black\/40 border-t-2 neon-border-green/g' components/CallToAction.tsx
sed -i '' 's/bg-white text-purple-600/glow-button bg-green-500 text-black border-2 border-green-400/g' components/CallToAction.tsx
sed -i '' 's/bg-white\/10/bg-black\/50 border border-gray-800/g' components/CallToAction.tsx

# Update Footer
sed -i '' 's/bg-gray-900/bg-black border-t-2 neon-border-green/g' components/Footer.tsx
sed -i '' 's/text-gray-400/text-gray-500/g' components/Footer.tsx
sed -i '' 's/bg-gray-800/bg-gray-900 border neon-border-green/g' components/Footer.tsx

# Update HowItWorks
sed -i '' 's/bg-white/bg-black\/30/g' components/HowItWorks.tsx
sed -i '' 's/text-purple-600/text-green-400 neon-green/g' components/HowItWorks.tsx
sed -i '' 's/from-blue-50 to-purple-50/from-green-500\/5 to-orange-500\/5 border-2 neon-border-green/g' components/HowItWorks.tsx
sed -i '' 's/bg-white rounded/bg-black\/50 border border-gray-800 rounded/g' components/HowItWorks.tsx

# Update Installation
sed -i '' 's/bg-gray-50/bg-black\/30/g' components/Installation.tsx
sed -i '' 's/bg-gray-900/bg-black border-2 neon-border-green terminal-scanline/g' components/Installation.tsx
sed -i '' 's/bg-white rounded/bg-black\/50 border border-gray-800 rounded/g' components/Installation.tsx
sed -i '' 's/bg-gray-50 rounded/bg-black\/40 border border-green-500\/20 rounded/g' components/Installation.tsx
sed -i '' 's/bg-blue-50/bg-green-500\/10/g' components/Installation.tsx
sed -i '' 's/border-blue-500/neon-border-green/g' components/Installation.tsx

echo "All colors updated to dark neon theme!"
