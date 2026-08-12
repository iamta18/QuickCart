const fs = require('fs');
const path = require('path');

function replaceDollars(dir) {
  const files = fs.readdirSync(dir);
  for (const file of files) {
    const fullPath = path.join(dir, file);
    if (fs.statSync(fullPath).isDirectory()) {
      replaceDollars(fullPath);
    } else if (fullPath.endsWith('.jsx') || fullPath.endsWith('.js')) {
      let content = fs.readFileSync(fullPath, 'utf8');
      
      // Replace $ followed by { with ₹{  e.g., $${price} -> ₹${price}
      content = content.replace(/\$\$\{/g, '₹${');
      
      // Replace >$ with >₹  (in JSX text like <span>$100</span>)
      content = content.replace(/>\$/g, '>₹');

      // Replace whitespace then $ then {  like `Total: $${total}`
      // Actually, standard template string interpolation is `${var}`. A literal dollar before it is `$${var}`.
      // So `$${` becomes `₹${`.
      
      // Other cases like "Price: $100" -> "Price: ₹100"
      content = content.replace(/\$(\d+)/g, '₹$1');

      fs.writeFileSync(fullPath, content, 'utf8');
    }
  }
}

replaceDollars(path.join(__dirname, 'src'));
console.log('Done replacing $ with ₹');
