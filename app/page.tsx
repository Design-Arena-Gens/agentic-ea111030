'use client';

import { useState } from 'react';
import { Search, TrendingUp, Eye, Copy, Download, ExternalLink } from 'lucide-react';

interface CompetitorAd {
  id: string;
  company: string;
  headline: string;
  description: string;
  cta: string;
  platform: string;
  impressions: string;
  engagement: string;
  runningDays: number;
  targeting: string[];
  imageUrl: string;
}

export default function Home() {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeTab, setActiveTab] = useState('discover');
  const [selectedAd, setSelectedAd] = useState<CompetitorAd | null>(null);

  // Mock data for competitor ads
  const competitorAds: CompetitorAd[] = [
    {
      id: '1',
      company: 'TechCorp',
      headline: '50% Off Premium Plans - Limited Time Only',
      description: 'Get access to all premium features with our exclusive offer. Join 10,000+ satisfied customers today.',
      cta: 'Get Started',
      platform: 'Facebook & Instagram',
      impressions: '2.3M',
      engagement: '12.5%',
      runningDays: 14,
      targeting: ['Age 25-45', 'Tech Interest', 'Business Owners'],
      imageUrl: 'https://via.placeholder.com/400x300/1877F2/ffffff?text=TechCorp+Ad'
    },
    {
      id: '2',
      company: 'FitnessPro',
      headline: 'Transform Your Body in 30 Days',
      description: 'Science-backed workout plans tailored to your goals. Free consultation with certified trainers.',
      cta: 'Start Free Trial',
      platform: 'Facebook',
      impressions: '1.8M',
      engagement: '15.2%',
      runningDays: 21,
      targeting: ['Age 18-35', 'Fitness Interest', 'Weight Loss'],
      imageUrl: 'https://via.placeholder.com/400x300/00C853/ffffff?text=FitnessPro+Ad'
    },
    {
      id: '3',
      company: 'EduLearn',
      headline: 'Master Coding in 12 Weeks - Guaranteed Job',
      description: 'Join the most effective bootcamp with 95% job placement rate. Flexible payment options available.',
      cta: 'Apply Now',
      platform: 'Facebook & Instagram',
      impressions: '3.1M',
      engagement: '18.7%',
      runningDays: 45,
      targeting: ['Age 20-40', 'Career Change', 'Tech Career'],
      imageUrl: 'https://via.placeholder.com/400x300/FF6D00/ffffff?text=EduLearn+Ad'
    },
    {
      id: '4',
      company: 'ShopStyle',
      headline: 'New Summer Collection - Up to 70% Off',
      description: 'Trending styles for the season. Free shipping on orders over $50. Shop now and save big!',
      cta: 'Shop Now',
      platform: 'Instagram',
      impressions: '5.2M',
      engagement: '22.3%',
      runningDays: 7,
      targeting: ['Age 18-30', 'Fashion Interest', 'Online Shoppers'],
      imageUrl: 'https://via.placeholder.com/400x300/E91E63/ffffff?text=ShopStyle+Ad'
    },
    {
      id: '5',
      company: 'CloudHost',
      headline: 'Enterprise Cloud Solutions - Start at $9/mo',
      description: '99.99% uptime guaranteed. Scale your business with our reliable infrastructure. 30-day money back.',
      cta: 'Try Free',
      platform: 'Facebook',
      impressions: '890K',
      engagement: '8.9%',
      runningDays: 60,
      targeting: ['Age 25-55', 'Business Owners', 'IT Professionals'],
      imageUrl: 'https://via.placeholder.com/400x300/3F51B5/ffffff?text=CloudHost+Ad'
    },
    {
      id: '6',
      company: 'MealPrep Co',
      headline: 'Healthy Meals Delivered - From $8 Per Meal',
      description: 'Chef-prepared, nutritionist-approved meals at your doorstep. Customize your weekly menu today.',
      cta: 'Order Now',
      platform: 'Facebook & Instagram',
      impressions: '1.5M',
      engagement: '19.4%',
      runningDays: 28,
      targeting: ['Age 25-50', 'Health Conscious', 'Busy Professionals'],
      imageUrl: 'https://via.placeholder.com/400x300/4CAF50/ffffff?text=MealPrep+Ad'
    }
  ];

  const filteredAds = competitorAds.filter(ad =>
    ad.company.toLowerCase().includes(searchQuery.toLowerCase()) ||
    ad.headline.toLowerCase().includes(searchQuery.toLowerCase()) ||
    ad.description.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const createSimilarAd = (ad: CompetitorAd) => {
    const template = `
=== AD COPY TEMPLATE ===

Headline: ${ad.headline}
Description: ${ad.description}
CTA: ${ad.cta}

Target Audience:
${ad.targeting.map(t => `- ${t}`).join('\n')}

Platform: ${ad.platform}

Performance Metrics:
- Impressions: ${ad.impressions}
- Engagement Rate: ${ad.engagement}
- Running Duration: ${ad.runningDays} days

=== YOUR AD VARIATION ===

Headline: [Your compelling headline here]
Description: [Your engaging description here]
CTA: [Your call-to-action here]

Tips for optimization:
1. Test different headlines focusing on benefits
2. Use social proof and urgency
3. Keep CTA clear and action-oriented
4. A/B test different targeting parameters
    `.trim();

    navigator.clipboard.writeText(template);
    alert('Ad template copied to clipboard!');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 dark:from-gray-900 dark:to-gray-800">
      {/* Header */}
      <header className="bg-white dark:bg-gray-800 shadow-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <Eye className="h-8 w-8 text-blue-600" />
              <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
                FB Ads Competitor Spy
              </h1>
            </div>
            <div className="flex items-center space-x-4">
              <span className="text-sm text-gray-600 dark:text-gray-300">
                Monitoring {competitorAds.length} active ads
              </span>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Search Bar */}
        <div className="mb-8">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
            <input
              type="text"
              placeholder="Search by company, headline, or keywords..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:bg-gray-700 dark:border-gray-600 dark:text-white"
            />
          </div>
        </div>

        {/* Tabs */}
        <div className="mb-6 flex space-x-4 border-b border-gray-200 dark:border-gray-700">
          <button
            onClick={() => setActiveTab('discover')}
            className={`pb-3 px-4 font-medium ${
              activeTab === 'discover'
                ? 'border-b-2 border-blue-600 text-blue-600'
                : 'text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white'
            }`}
          >
            Discover Ads
          </button>
          <button
            onClick={() => setActiveTab('insights')}
            className={`pb-3 px-4 font-medium ${
              activeTab === 'insights'
                ? 'border-b-2 border-blue-600 text-blue-600'
                : 'text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white'
            }`}
          >
            Top Performers
          </button>
        </div>

        {/* Stats Overview */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 dark:text-gray-400">Total Ads Tracked</p>
                <p className="text-2xl font-bold text-gray-900 dark:text-white">{competitorAds.length}</p>
              </div>
              <TrendingUp className="h-8 w-8 text-green-500" />
            </div>
          </div>
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 dark:text-gray-400">Avg Engagement</p>
                <p className="text-2xl font-bold text-gray-900 dark:text-white">15.8%</p>
              </div>
              <TrendingUp className="h-8 w-8 text-blue-500" />
            </div>
          </div>
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 dark:text-gray-400">Total Impressions</p>
                <p className="text-2xl font-bold text-gray-900 dark:text-white">14.8M</p>
              </div>
              <Eye className="h-8 w-8 text-purple-500" />
            </div>
          </div>
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 dark:text-gray-400">Avg Run Time</p>
                <p className="text-2xl font-bold text-gray-900 dark:text-white">29 days</p>
              </div>
              <TrendingUp className="h-8 w-8 text-orange-500" />
            </div>
          </div>
        </div>

        {/* Ads Grid */}
        {activeTab === 'discover' && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredAds.map((ad) => (
              <div
                key={ad.id}
                className="bg-white dark:bg-gray-800 rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition-shadow cursor-pointer"
                onClick={() => setSelectedAd(ad)}
              >
                <div className="h-48 bg-gray-200 dark:bg-gray-700 flex items-center justify-center">
                  <img src={ad.imageUrl} alt={ad.company} className="w-full h-full object-cover" />
                </div>
                <div className="p-5">
                  <div className="flex items-center justify-between mb-3">
                    <h3 className="text-lg font-bold text-gray-900 dark:text-white">{ad.company}</h3>
                    <span className="text-xs bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-200 px-2 py-1 rounded">
                      {ad.runningDays}d
                    </span>
                  </div>
                  <h4 className="text-md font-semibold text-gray-800 dark:text-gray-200 mb-2">
                    {ad.headline}
                  </h4>
                  <p className="text-sm text-gray-600 dark:text-gray-400 mb-4 line-clamp-2">
                    {ad.description}
                  </p>
                  <div className="flex items-center justify-between text-sm mb-4">
                    <div>
                      <span className="text-gray-500 dark:text-gray-400">Impressions:</span>
                      <span className="ml-1 font-semibold text-gray-900 dark:text-white">{ad.impressions}</span>
                    </div>
                    <div>
                      <span className="text-gray-500 dark:text-gray-400">Engagement:</span>
                      <span className="ml-1 font-semibold text-green-600 dark:text-green-400">{ad.engagement}</span>
                    </div>
                  </div>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      createSimilarAd(ad);
                    }}
                    className="w-full bg-blue-600 hover:bg-blue-700 text-white font-medium py-2 px-4 rounded-lg flex items-center justify-center space-x-2 transition-colors"
                  >
                    <Copy className="h-4 w-4" />
                    <span>Create Similar Ad</span>
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}

        {activeTab === 'insights' && (
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6">
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">Top Performing Ads</h2>
            <div className="space-y-4">
              {[...competitorAds]
                .sort((a, b) => parseFloat(b.engagement) - parseFloat(a.engagement))
                .slice(0, 5)
                .map((ad, index) => (
                  <div
                    key={ad.id}
                    className="flex items-center justify-between p-4 border border-gray-200 dark:border-gray-700 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 cursor-pointer"
                    onClick={() => setSelectedAd(ad)}
                  >
                    <div className="flex items-center space-x-4">
                      <div className="flex items-center justify-center w-8 h-8 bg-blue-100 dark:bg-blue-900 text-blue-600 dark:text-blue-300 rounded-full font-bold">
                        {index + 1}
                      </div>
                      <div>
                        <h4 className="font-semibold text-gray-900 dark:text-white">{ad.company}</h4>
                        <p className="text-sm text-gray-600 dark:text-gray-400">{ad.headline}</p>
                      </div>
                    </div>
                    <div className="flex items-center space-x-6">
                      <div className="text-right">
                        <p className="text-sm text-gray-500 dark:text-gray-400">Engagement</p>
                        <p className="font-bold text-green-600 dark:text-green-400">{ad.engagement}</p>
                      </div>
                      <div className="text-right">
                        <p className="text-sm text-gray-500 dark:text-gray-400">Impressions</p>
                        <p className="font-bold text-gray-900 dark:text-white">{ad.impressions}</p>
                      </div>
                      <ExternalLink className="h-5 w-5 text-gray-400" />
                    </div>
                  </div>
                ))}
            </div>
          </div>
        )}
      </main>

      {/* Ad Detail Modal */}
      {selectedAd && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50"
          onClick={() => setSelectedAd(null)}
        >
          <div
            className="bg-white dark:bg-gray-800 rounded-lg max-w-2xl w-full max-h-[90vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="p-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-2xl font-bold text-gray-900 dark:text-white">{selectedAd.company}</h3>
                <button
                  onClick={() => setSelectedAd(null)}
                  className="text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200"
                >
                  ✕
                </button>
              </div>

              <div className="mb-6">
                <img src={selectedAd.imageUrl} alt={selectedAd.company} className="w-full rounded-lg" />
              </div>

              <div className="space-y-4">
                <div>
                  <h4 className="font-semibold text-gray-700 dark:text-gray-300 mb-1">Headline</h4>
                  <p className="text-gray-900 dark:text-white">{selectedAd.headline}</p>
                </div>

                <div>
                  <h4 className="font-semibold text-gray-700 dark:text-gray-300 mb-1">Description</h4>
                  <p className="text-gray-900 dark:text-white">{selectedAd.description}</p>
                </div>

                <div>
                  <h4 className="font-semibold text-gray-700 dark:text-gray-300 mb-1">Call to Action</h4>
                  <p className="text-gray-900 dark:text-white">{selectedAd.cta}</p>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <h4 className="font-semibold text-gray-700 dark:text-gray-300 mb-1">Platform</h4>
                    <p className="text-gray-900 dark:text-white">{selectedAd.platform}</p>
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-700 dark:text-gray-300 mb-1">Running Days</h4>
                    <p className="text-gray-900 dark:text-white">{selectedAd.runningDays} days</p>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <h4 className="font-semibold text-gray-700 dark:text-gray-300 mb-1">Impressions</h4>
                    <p className="text-gray-900 dark:text-white">{selectedAd.impressions}</p>
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-700 dark:text-gray-300 mb-1">Engagement Rate</h4>
                    <p className="text-green-600 dark:text-green-400 font-bold">{selectedAd.engagement}</p>
                  </div>
                </div>

                <div>
                  <h4 className="font-semibold text-gray-700 dark:text-gray-300 mb-2">Target Audience</h4>
                  <div className="flex flex-wrap gap-2">
                    {selectedAd.targeting.map((target, idx) => (
                      <span
                        key={idx}
                        className="bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-200 px-3 py-1 rounded-full text-sm"
                      >
                        {target}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <div className="mt-6 flex space-x-3">
                <button
                  onClick={() => createSimilarAd(selectedAd)}
                  className="flex-1 bg-blue-600 hover:bg-blue-700 text-white font-medium py-3 px-4 rounded-lg flex items-center justify-center space-x-2 transition-colors"
                >
                  <Copy className="h-5 w-5" />
                  <span>Create Similar Ad</span>
                </button>
                <button
                  onClick={() => {
                    const data = JSON.stringify(selectedAd, null, 2);
                    const blob = new Blob([data], { type: 'application/json' });
                    const url = URL.createObjectURL(blob);
                    const a = document.createElement('a');
                    a.href = url;
                    a.download = `${selectedAd.company}-ad-data.json`;
                    a.click();
                  }}
                  className="bg-gray-600 hover:bg-gray-700 text-white font-medium py-3 px-4 rounded-lg flex items-center justify-center space-x-2 transition-colors"
                >
                  <Download className="h-5 w-5" />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
