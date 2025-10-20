document.addEventListener('DOMContentLoaded', function() {
    const platformButtons = document.querySelectorAll('.platform-btn');
    const generateBtn = document.getElementById('generateBtn');
    const resultsSection = document.getElementById('results');
    const platformResults = document.getElementById('platformResults');

    let selectedPlatform = 'all';

    platformButtons.forEach(btn => {
        btn.addEventListener('click', function() {
            platformButtons.forEach(b => b.classList.remove('active'));
            this.classList.add('active');
            selectedPlatform = this.dataset.platform;
        });
    });

    generateBtn.addEventListener('click', generateLinks);

    function generateLinks() {
        const flipkartUrl = document.getElementById('flipkartUrl').value;
        const trackingId = document.getElementById('trackingId').value;
        const productName = document.getElementById('productName').value || 'Flipkart Product';

        if (!flipkartUrl || !trackingId) {
            alert('Please enter both Flipkart URL and Affiliate ID');
            return;
        }

        if (!flipkartUrl.includes('flipkart.com')) {
            alert('Please enter a valid Flipkart URL');
            return;
        }

        const affiliateLink = generateAffiliateLink(flipkartUrl, trackingId);
        const platforms = selectedPlatform === 'all' 
            ? ['instagram', 'youtube', 'twitter', 'tiktok'] 
            : [selectedPlatform];

        displayResults(platforms, affiliateLink, productName);
        document.getElementById('resetBtn').style.display = 'block';
    }

    function generateAffiliateLink(url, trackingId) {
        // Flipkart affiliate parameter: affid
        let cleanUrl = url.split('?')[0].split('&')[0];
        
        if (cleanUrl.includes('?')) {
            return `${cleanUrl}&affid=${trackingId}`;
        } else {
            return `${cleanUrl}?affid=${trackingId}`;
        }
    }

    function displayResults(platforms, affiliateLink, productName) {
        platformResults.innerHTML = '';
        
        platforms.forEach(platform => {
            const content = generatePlatformContent(platform, affiliateLink, productName);
            const platformCard = createPlatformCard(platform, content);
            platformResults.appendChild(platformCard);
        });

        resultsSection.style.display = 'block';
        resultsSection.scrollIntoView({ behavior: 'smooth' });
    }

    function generatePlatformContent(platform, affiliateLink, productName) {
        const platforms = {
            instagram: {
                name: 'Instagram',
                icon: '📷',
                content: {
                    bio: `Check out ${productName} on Flipkart! 🔥 ${affiliateLink}`,
                    story: `Swipe up for ${productName} deal! 🚀`,
                    caption: `Amazing deal on ${productName}! 💫\nLink in bio 👆\n\n#FlipkartDeals #Shopping`
                }
            },
            youtube: {
                name: 'YouTube', 
                icon: '📺',
                content: `Product mentioned: ${productName}\n\nBuy here: ${affiliateLink}\n\nFlipkart affiliate link - thanks for support! 👍`
            },
            twitter: {
                name: 'Twitter',
                icon: '🐦', 
                content: `Great deal on ${productName} from Flipkart! 👀\n\n${affiliateLink}\n\n#FlipkartDeal #Shopping`
            },
            tiktok: {
                name: 'TikTok',
                icon: '🎵',
                content: `This ${productName} deal is fire! 🔥\nLink in bio! 👆\n\n#FlipkartHaul #TikTokMadeMeBuyIt`
            }
        };

        return platforms[platform];
    }

    function createPlatformCard(platform, content) {
        const card = document.createElement('div');
        card.className = 'platform-result-card';
        
        let cardContent = '';
        
        if (platform === 'instagram') {
            cardContent = `
                <div class="platform-header">
                    <h4>${content.icon} ${content.name}</h4>
                </div>
                <div class="content-section">
                    <strong>Bio Text:</strong>
                    <div class="generated-content">${content.content.bio}</div>
                    <button class="copy-btn" onclick="copyToClipboard('${content.content.bio.replace(/'/g, "\\'")}')">Copy Bio</button>
                </div>
                <div class="content-section">
                    <strong>Story Mention:</strong>
                    <div class="generated-content">${content.content.story}</div>
                    <button class="copy-btn" onclick="copyToClipboard('${content.content.story.replace(/'/g, "\\'")}')">Copy Story</button>
                </div>
                <div class="content-section">
                    <strong>Post Caption:</strong>
                    <div class="generated-content">${content.content.caption}</div>
                    <button class="copy-btn" onclick="copyToClipboard('${content.content.caption.replace(/'/g, "\\'")}')">Copy Caption</button>
                </div>
            `;
        } else {
            cardContent = `
                <div class="platform-header">
                    <h4>${content.icon} ${content.name}</h4>
                </div>
                <div class="generated-content">${content.content}</div>
                <button class="copy-btn" onclick="copyToClipboard('${content.content.replace(/'/g, "\\'")}')">Copy Content</button>
            `;
        }
        
        card.innerHTML = cardContent;
        return card;
    }
});

function resetTool() {
    document.getElementById('flipkartUrl').value = '';
    document.getElementById('trackingId').value = '';
    document.getElementById('productName').value = '';
    document.getElementById('results').style.display = 'none';
    document.getElementById('resetBtn').style.display = 'none';
    
    document.querySelectorAll('.platform-btn').forEach(btn => {
        btn.classList.remove('active');
    });
    document.querySelector('[data-platform="all"]').classList.add('active');
    
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

function copyToClipboard(text) {
    navigator.clipboard.writeText(text).then(() => {
        alert('Copied to clipboard! ✅');
    }).catch(err => {
        const textArea = document.createElement('textarea');
        textArea.value = text;
        document.body.appendChild(textArea);
        textArea.select();
        document.execCommand('copy');
        document.body.removeChild(textArea);
        alert('Copied to clipboard! ✅');
    });
}
