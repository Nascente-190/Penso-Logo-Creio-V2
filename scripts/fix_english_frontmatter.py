import os
import re

def fix_frontmatter(root_dir):
    for root, dirs, files in os.walk(root_dir):
        for file in files:
            if file.endswith("-en.md"):
                filepath = os.path.join(root, file)
                with open(filepath, 'r', encoding='utf-8') as f:
                    original_content = f.read()

                content = original_content

                # Extract title from markdown body
                # Pattern: ## ***Title***
                title_match = re.search(r'## \*\*\*(.*?)\*\*\*', content)
                new_title = None
                if title_match:
                    new_title = title_match.group(1).strip()
                
                if new_title:
                    # Replace title in frontmatter
                    # We look for "titulo: " followed by quotes or not, until newline
                    # Regex for frontmatter title
                    # Note: We must restrict to the YAML block (between ---) to avoid false positives, 
                    # but typically 'titulo:' is only in frontmatter.
                    content = re.sub(r'(^titulo:\s*)(["\'].*?["\']|.*?)(\s*$)', f'\\1"{new_title}"\\3', content, count=1, flags=re.MULTILINE)
                    
                # Fix readTime: "min de leitura" -> "min read"
                content = content.replace("min de leitura", "min read")

                if content != original_content:
                    print(f"Updating {file} -> {new_title if new_title else 'readTime fix'}")
                    with open(filepath, 'w', encoding='utf-8') as f:
                        f.write(content)

if __name__ == "__main__":
    fix_frontmatter("/home/nascente/Desktop/PensoLogoCreio/src/content/biblia")
