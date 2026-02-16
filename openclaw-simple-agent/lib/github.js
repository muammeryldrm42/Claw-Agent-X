/**
 * GitHub Tool - Vercel serverless uyumlu
 * API key gerektirmez!
 */

export class GitHubTool {
  constructor() {
    this.baseUrl = 'https://api.github.com';
  }

  async getRepoInfo(owner, repo) {
    try {
      const response = await fetch(`${this.baseUrl}/repos/${owner}/${repo}`, {
        headers: {
          'Accept': 'application/vnd.github.v3+json',
          'User-Agent': 'OpenClaw-Simple-Agent'
        }
      });
      
      if (!response.ok) {
        throw new Error(`GitHub API error: ${response.status}`);
      }

      const data = await response.json();
      
      return {
        name: data.name,
        fullName: data.full_name,
        description: data.description,
        stars: data.stargazers_count,
        forks: data.forks_count,
        watchers: data.watchers_count,
        language: data.language,
        license: data.license?.name || 'Belirtilmemiş',
        createdAt: new Date(data.created_at).toLocaleDateString('tr-TR'),
        updatedAt: new Date(data.updated_at).toLocaleDateString('tr-TR'),
        topics: data.topics || [],
        homepage: data.homepage,
        defaultBranch: data.default_branch,
        openIssues: data.open_issues_count,
        size: data.size,
        archived: data.archived,
        disabled: data.disabled
      };
    } catch (error) {
      console.error('GitHub repo bilgisi alınamadı:', error);
      return null;
    }
  }

  async getReadme(owner, repo) {
    try {
      const response = await fetch(
        `${this.baseUrl}/repos/${owner}/${repo}/readme`,
        {
          headers: {
            'Accept': 'application/vnd.github.v3.raw',
            'User-Agent': 'OpenClaw-Simple-Agent'
          }
        }
      );

      if (!response.ok) {
        return null;
      }

      return await response.text();
    } catch (error) {
      console.error('README alınamadı:', error);
      return null;
    }
  }

  async getRecentCommits(owner, repo, count = 5) {
    try {
      const response = await fetch(
        `${this.baseUrl}/repos/${owner}/${repo}/commits?per_page=${count}`,
        {
          headers: {
            'Accept': 'application/vnd.github.v3+json',
            'User-Agent': 'OpenClaw-Simple-Agent'
          }
        }
      );

      if (!response.ok) {
        return [];
      }

      const commits = await response.json();
      return commits.map((commit) => ({
        sha: commit.sha.substring(0, 7),
        message: commit.commit.message.split('\n')[0],
        author: commit.commit.author.name,
        date: new Date(commit.commit.author.date).toLocaleDateString('tr-TR'),
        url: commit.html_url
      }));
    } catch (error) {
      console.error('Commitler alınamadı:', error);
      return [];
    }
  }

  async getLanguages(owner, repo) {
    try {
      const response = await fetch(
        `${this.baseUrl}/repos/${owner}/${repo}/languages`,
        {
          headers: {
            'Accept': 'application/vnd.github.v3+json',
            'User-Agent': 'OpenClaw-Simple-Agent'
          }
        }
      );

      if (!response.ok) {
        return {};
      }

      return await response.json();
    } catch (error) {
      console.error('Diller alınamadı:', error);
      return {};
    }
  }

  parseGitHubUrl(url) {
    const match = url.match(/github\.com\/([^/]+)\/([^/]+)/);
    if (!match) {
      return null;
    }

    return {
      owner: match[1],
      repo: match[2].replace(/\.git$/, '')
    };
  }

  async analyzeRepository(url) {
    const parsed = this.parseGitHubUrl(url);
    if (!parsed) {
      return '❌ Geçersiz GitHub URL formatı';
    }

    const { owner, repo } = parsed;

    const [repoInfo, readme, commits, languages] = await Promise.all([
      this.getRepoInfo(owner, repo),
      this.getReadme(owner, repo),
      this.getRecentCommits(owner, repo),
      this.getLanguages(owner, repo)
    ]);

    if (!repoInfo) {
      return '❌ Repo bilgileri alınamadı. Repo public mi?';
    }

    let analysis = `
🔍 **GitHub Repo Analizi**

📦 **${repoInfo.fullName}**
${repoInfo.description || 'Açıklama yok'}

📊 **İstatistikler:**
⭐ Yıldız: ${repoInfo.stars.toLocaleString('tr-TR')}
🔱 Fork: ${repoInfo.forks.toLocaleString('tr-TR')}
👀 İzleyici: ${repoInfo.watchers.toLocaleString('tr-TR')}
📝 Ana Dil: ${repoInfo.language || 'Belirtilmemiş'}
📜 Lisans: ${repoInfo.license}
❗ Açık Issue: ${repoInfo.openIssues}
💾 Boyut: ${(repoInfo.size / 1024).toFixed(2)} MB

📅 **Tarihler:**
Oluşturulma: ${repoInfo.createdAt}
Son Güncelleme: ${repoInfo.updatedAt}
`;

    if (Object.keys(languages).length > 0) {
      const total = Object.values(languages).reduce((a, b) => a + b, 0);
      analysis += '\n💻 **Dil Dağılımı:**\n';
      Object.entries(languages)
        .sort((a, b) => b[1] - a[1])
        .slice(0, 5)
        .forEach(([lang, bytes]) => {
          const percentage = ((bytes / total) * 100).toFixed(1);
          analysis += `• ${lang}: ${percentage}%\n`;
        });
    }

    if (repoInfo.topics && repoInfo.topics.length > 0) {
      analysis += `\n🏷️  **Konular:** ${repoInfo.topics.join(', ')}`;
    }

    if (repoInfo.homepage) {
      analysis += `\n🌐 **Website:** ${repoInfo.homepage}`;
    }

    if (repoInfo.archived) {
      analysis += '\n⚠️  **UYARI:** Bu repo arşivlenmiş';
    }

    if (commits.length > 0) {
      analysis += '\n\n📝 **Son Commitler:**\n';
      commits.forEach((commit, i) => {
        analysis += `\n${i + 1}. \`${commit.sha}\` - ${commit.message}\n`;
        analysis += `   👤 ${commit.author} | 📅 ${commit.date}`;
      });
    }

    if (readme) {
      const readmeLines = readme.split('\n');
      const readmePreview = readmeLines.slice(0, 15).join('\n');
      analysis += `\n\n📖 **README Önizleme:**\n\`\`\`\n${readmePreview}\n${readmeLines.length > 15 ? '...\n' : ''}\`\`\``;
    }

    analysis += `\n\n🔗 **Linkler:**
• Code: https://github.com/${owner}/${repo}
• Issues: https://github.com/${owner}/${repo}/issues
• Pull Requests: https://github.com/${owner}/${repo}/pulls
• Insights: https://github.com/${owner}/${repo}/pulse
`;

    return analysis.trim();
  }
}
