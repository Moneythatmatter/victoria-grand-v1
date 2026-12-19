"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { Calendar, User, ArrowUpRight, Search } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { MAHAPRASAD_IMAGE, JAGANNATH_TEMPLE_IMAGE } from "@/lib/heritage-images";
import {
  RoyalCornerOrnament,
  RoyalDivider,
} from "@/components/royal-corner-ornament";

const blogPosts = [
  {
    id: 26,
    slug: "celebrating-new-year-in-puri-best-places-to-visit-and-things-to-do",
    title: "Celebrating New Year in Puri: Best Places to Visit and Things to Do",
    excerpt:
      "There are many ways to welcome a new year, but spending the first few days of January by the sea has its own charm. In Puri, the sound of waves, the spiritual atmosphere around Shree Jagannath Temple, and the pleasant winter weather come together to create a memorable holiday experience...",
    author: "Vikram Singh",
    date: "December 19, 2026",
    category: "Travel",
    image: "/assets/blog/celebrating-new-year-in-puri-best-places-to-visit-and-things-to-do.jpg",
    readTime: "7 min",
    featured: true,
  },
  {
    id: 25,
    slug: "raghurajpur-heritage-village-pattachitra-art-gotipua-dance-artisan-workshops",
    title:
      "Raghurajpur Heritage Village: A Complete Travel Guide to Pattachitra Art, Gotipua Dance & Artisan Workshops",
    excerpt:
      "Just 11-14 kms from Puri, Raghurajpur Heritage Village offers a closer look at Odisha's traditional art and culture. Known for its Pattachitra paintings, palm leaf engravings, wooden crafts and Gotipua dance, the village is a destination where artistic traditions continue through generations of artisan families...",
    author: "Vikram Singh",
    date: "December 4, 2026",
    category: "Heritage",
    image: "/assets/blog/raghurajpur-heritage-village-pattachitra-art-gotipua-dance-artisan-workshops.jpg",
    readTime: "7 min",
    featured: true,
  },
  {
    id: 24,
    slug: "cyclone-alert-in-puri-what-travellers-should-know-before-planning-their-visit",
    title:
      "Cyclone Alert in Puri: What Travellers Should Know Before Planning Their Visit",
    excerpt:
      "Puri is one of Odisha's most popular coastal destinations, attracting visitors throughout the year for its beaches, spiritual heritage and cultural experiences. However, its location along the Bay of Bengal also makes it vulnerable to cyclones, particularly during the monsoon and post-monsoon months...",
    author: "Vikram Singh",
    date: "November 21, 2026",
    category: "Travel",
    image: "/assets/blog/cyclone-alert-in-puri-what-travellers-should-know-before-planning-their-visit.jpg",
    readTime: "6 min",
    featured: true,
  },
  {
    id: 23,
    slug: "puri-during-kartik-purnima-2026-explore-the-spiritual-beauty-of-jagannath-dham",
    title:
      "Puri During Kartik Purnima 2026: Explore the Spiritual Beauty of Jagannath Dham",
    excerpt:
      "Kartik Purnima is one of the most meaningful occasions to experience the spiritual and cultural character of Odisha. In Puri, the sacred home of Lord Jagannath, the festival brings together devotion, age-old traditions and the maritime heritage of the state. From the early-morning ritual of Boita Bandana to the special atmosphere around Jagannath Temple...",
    author: "Vikram Singh",
    date: "November 16, 2026",
    category: "Heritage",
    image: "/assets/blog/puri-during-kartik-purnima-2026-explore-the-spiritual-beauty-of-jagannath-dham.jpg",
    readTime: "6 min",
    featured: true,
  },
  {
    id: 22,
    slug: "puri-in-the-rain-how-chunara-sevayats-carry-the-sacred-bana-to-the-top-of-jagannath-temple",
    title:
      "Puri in the Rain: How Chunara Sevayats Carry the Sacred Bana to the Top of Jagannath Temple",
    excerpt:
      "Rain transforms Puri. The sea becomes more dramatic, the streets glisten with fresh showers, and the sight of the sacred flag fluttering above the Jagannath Temple carries a special significance for devotees. Even when the weather turns challenging, one of the temple’s most distinctive traditions remains a powerful part of its daily rhythm: the changing of the Patitapabana Bana by the Chunara Sevayats...",
    author: "Vikram Singh",
    date: "November 3, 2026",
    category: "Heritage",
    image: "/assets/blog/puri-in-the-rain-how-chunara-sevayats-carry-the-sacred-bana-to-the-top-of-jagannath-temple.jpg",
    readTime: "6 min",
    featured: true,
  },
  {
    id: 21,
    slug: "gaja-lakshmi-puja-2026-date-rituals-significance-odisha",
    title:
      "Gaja Lakshmi Puja 2026: Date, Rituals and Significance of the Festival in Odisha",
    excerpt:
      "Odisha's festive season brings communities together through traditions that celebrate faith, prosperity and cultural heritage. Among these celebrations, Gaja Lakshmi Puja holds a special place, with households and local communities worshipping Goddess Lakshmi and seeking blessings for well-being and abundance...",
    author: "Vikram Singh",
    date: "October 24, 2026",
    category: "Heritage",
    image: "/assets/blog/gaja-lakshmi-puja-2026-date-rituals-significance-odisha.jpg",
    readTime: "6 min",
    featured: true,
  },
  {
    id: 20,
    slug: "puri-konark-chilika-3-day-winter-trip-plan",
    title: "Puri, Konark and Chilika: A 3-Day Winter Trip Plan",
    excerpt:
      "Winter is a wonderful time to explore coastal Odisha, with opportunities to visit historic temples, spend time by the beach and discover the natural beauty of Chilika Lake. If you have three days to spare, a trip covering Puri, Konark and Chilika can offer a mix of culture, architecture, coastal scenery and wildlife...",
    author: "Vikram Singh",
    date: "October 17, 2026",
    category: "Travel",
    image: "/assets/blog/puri-konark-chilika-3-day-winter-trip-plan.jpg",
    readTime: "7 min",
    featured: true,
  },
  {
    id: 19,
    slug: "why-cant-you-hear-the-sea-inside-jagannath-temple",
    title:
      "Why Can’t You Hear the Sea Inside Jagannath Temple? The Story of Meghanada Pacheri",
    excerpt:
      "Puri is known for two things that draw visitors from across India and beyond: the sacred Shree Jagannath Temple and the Bay of Bengal. Yet, a fascinating question has been associated with the temple for generations: why does the sound of the sea seem to fade when you enter the temple complex?...",
    author: "Vikram Singh",
    date: "October 12, 2026",
    category: "Heritage",
    image: "/assets/blog/why-cant-you-hear-the-sea-inside-jagannath-temple.jpg",
    readTime: "6 min",
    featured: true,
  },
  {
    id: 18,
    slug: "why-stay-in-a-boutique-hotel-in-puri-instead-of-a-large-resort",
    title:
      "Why Stay in a Boutique Hotel in Puri Instead of a Large Resort?",
    excerpt:
      "When planning a holiday in Puri, choosing where to stay can be just as important as deciding what to visit. A large resort may offer extensive facilities, spacious grounds, and several activities under one roof. But is a large resort always what you need from a Puri holiday?...",
    author: "Vikram Singh",
    date: "October 3, 2026",
    category: "Hospitality",
    image: "/assets/blog/why-stay-in-a-boutique-hotel-in-puri-instead-of-a-large-resort.jpg",
    readTime: "6 min",
    featured: true,
  },
  {
    id: 17,
    slug: "traveling-to-puri-complete-weather-guide",
    title:
      "Traveling to Puri? Complete Weather Guide Before Your Trip: Best Time to Visit, What to Pack & Things to Do",
    excerpt:
      "Planning a Puri trip is not only about deciding where to stay or what places to visit. Knowing the weather before travelling can make a real difference to how comfortably you explore the city, spend time at Puri Beach and plan a visit to the Jagannath Temple...",
    author: "Vikram Singh",
    date: "September 26, 2026",
    category: "Travel",
    image: "/assets/blog/traveling-to-puri-complete-weather-guide.jpg",
    readTime: "7 min",
    featured: true,
  },
  {
    id: 16,
    slug: "5-interesting-facts-about-puri-you-need-to-know-before-you-visit",
    title:
      "5 Interesting Facts About Puri You Need to Know Before You Visit",
    excerpt:
      "Most visitors arrive in Puri already knowing the basics — the Jagannath Temple, the beach, the Rath Yatra. What tends to surprise first-time visitors is everything layered underneath that surface. Puri's history and culture run far deeper than a single darshan reveals, and some of the most fascinating facts about Puri Odisha involve traditions most tourists never hear about at all...",
    author: "Vikram Singh",
    date: "September 17, 2026",
    category: "Heritage",
    image: "/assets/blog/5-interesting-facts-about-puri-you-need-to-know-before-you-visit.jpg",
    readTime: "7 min",
    featured: true,
  },
  {
    id: 15,
    slug: "chandan-hazuri-road-puri-best-kept-stay-secret",
    title:
      "At the Crossroads of Faith & Sea: Why Chandan Hazuri Road Is Puri's Best-Kept Stay Secret",
    excerpt:
      "Ask a dozen visitors where to stay in Puri and most will point you toward the obvious choices — right by the temple, or right on the beach. Few will mention the quieter road that actually sits between both, close enough to reach either on foot, yet calm enough to feel like a genuine retreat rather than the middle of the action...",
    author: "Vikram Singh",
    date: "September 12, 2026",
    category: "Hospitality",
    image: "/assets/blog/chandan-hazuri-road-puri-best-kept-stay-secret.jpg",
    readTime: "6 min",
    featured: true,
  },
  {
    id: 14,
    slug: "the-story-of-janmashtami-krishna-to-jagannath",
    title:
      "The Story of Janmashtami: From Krishna's Birth to the Divine Form of Jagannath",
    excerpt:
      "Every year, somewhere between the last showers of monsoon and the first cool evenings of autumn, India pauses for a night that's celebrated with a particular kind of joy — cradles rocked in homes with no infant in them, conch shells sounding at midnight...",
    author: "Vikram Singh",
    date: "September 4, 2026",
    category: "Heritage",
    image: "/assets/blog/the-story-of-janmashtami-krishna-to-jagannath.jpg",
    readTime: "7 min",
    featured: true,
  },
  {
    id: 13,
    slug: "travelling-to-puri-for-rakhi-purnima",
    title:
      "Travelling to Puri for Rakhi Purnima? How to Plan a Comfortable Jagannath Temple Trip",
    excerpt:
      "Rakhi Purnima carries a certain warmth wherever it's celebrated, but in Puri, it lands on a day already thick with sacred significance — the same Shravan Purnima that closes out Jhulana Jatra at the Jagannath Temple...",
    author: "Vikram Singh",
    date: "August 27, 2026",
    category: "Travel",
    image: "/assets/blog/travelling-to-puri-for-rakhi-purnima.jpg",
    readTime: "6 min",
    featured: true,
  },
  {
    id: 12,
    slug: "best-boutique-hotel-in-puri-for-jhulana-jatra",
    title:
      "Best Boutique Hotel in Puri for Jhulana Jatra: Why Choose Victoria Grand Hotel?",
    excerpt:
      "There's a particular kind of magic that settles over Puri in the last week of Shravan. The monsoon clouds hang low over the Bay of Bengal, the air smells faintly of rain and marigold, and inside the Jagannath Temple, something gentler than Rath Yatra's roar is taking place...",
    author: "Vikram Singh",
    date: "August 22, 2026",
    category: "Hospitality",
    image: "/assets/blog/best-boutique-hotel-in-puri-for-jhulana-jatra.jpg",
    readTime: "6 min",
    featured: true,
  },
  {
    id: 11,
    slug: "jagannath-temple-puri-darshan-guide",
    title:
      "Jagannath Temple Puri Darshan Guide: Everything First-Time Visitors Should Know",
    excerpt:
      "There's a moment that catches most first-time visitors off guard. You step off the train or out of your cab, the salt air from the Bay of Bengal still on your skin, and somewhere ahead the spire of the Jagannath Temple rises over Puri's rooftops...",
    author: "Vikram Singh",
    date: "August 17, 2026",
    category: "Heritage",
    image: JAGANNATH_TEMPLE_IMAGE,
    readTime: "7 min",
    featured: true,
  },
  {
    id: 10,
    slug: "blue-flag-beach-vs-golden-beach-puri",
    title: "Blue Flag Beach vs Golden Beach: Which One Should You Visit in Puri?",
    excerpt:
      '"Every trip to Puri eventually leads to the sea. But when you hear people talking about Blue Flag Beach and Golden Beach, one question naturally comes to mind—aren\'t they the same? Not quite." Puri is blessed with a stunning coastline...',
    author: "Vikram Singh",
    date: "August 8, 2026",
    category: "Travel",
    image: "/assets/blog/blue-flag-beach-vs-golden-beach-puri.png",
    readTime: "7 min",
    featured: true,
  },
  {
    id: 9,
    slug: "post-ratha-yatra-travel-guide-puri",
    title:
      "Your Post-Ratha Yatra Travel Guide: Boutique Stays, Beaches & Temple Experiences",
    excerpt:
      '"The chariots may have returned to the temple, but Puri still has countless stories waiting to be discovered." Discover post-festival serenity, shorter temple queues, and boutique luxury in Puri.',
    author: "Vikram Singh",
    date: "July 28, 2026",
    category: "Travel",
    image: "/assets/blog/post-ratha-yatra-travel-guide-puri.png",
    readTime: "7 min",
    featured: true,
  },
  {
    id: 8,
    slug: "boutique-luxury-puri-ratha-yatra-stay",
    title: "Boutique Luxury Meets Sacred Puri: Where to Stay for Ratha Yatra",
    excerpt:
      "You don't have to choose between the sacred chaos of Ratha Yatra and a genuinely comfortable stay. Here's why a boutique hotel near the temple and beach changes the trip.",
    author: "Vikram Singh",
    date: "July 19, 2026",
    category: "Hospitality",
    image: "/assets/blog/boutique-luxury-puri-ratha-yatra-stay.webp",
    readTime: "7 min",
    featured: true,
  },
  {
    id: 7,
    slug: "rath-yatra-route-puri-explained",
    title: "Rath Yatra Route in Puri Explained: The Journey Along Bada Danda",
    excerpt:
      "Explore the 3-kilometre Bada Danda road, the sacred route of Puri's Rath Yatra connecting the Jagannath and Gundicha temples.",
    author: "Raj Kumar",
    date: "July 15, 2026",
    category: "Heritage",
    image: "/assets/images/spiritual-rath-yatra.png",
    readTime: "7 min",
    featured: true,
  },
  {
    id: 1,
    slug: "jagannath-temple-spiritual-journey",
    title: "The Spiritual Journey: Understanding Jagannath Temple",
    excerpt:
      "Explore the profound spiritual significance of one of India's most sacred pilgrimage sites and its cultural impact on Puri.",
    author: "Raj Kumar",
    date: "March 15, 2024",
    category: "Heritage",
    image: JAGANNATH_TEMPLE_IMAGE,
    readTime: "8 min",
    featured: true,
  },
  {
    id: 2,
    slug: "applique-art-odisha-craft",
    title: "The Art of Appliqué: Odisha's Living Heritage",
    excerpt:
      "Discover the intricate technique of appliqué art and how artisans preserve this traditional craft for generations.",
    author: "Priya Sharma",
    date: "March 10, 2024",
    category: "Culture",
    image:
      "https://images.unsplash.com/photo-1578749556568-bc2c40e68b61?q=80&w=1200",
    readTime: "6 min",
    featured: false,
  },
  {
    id: 3,
    slug: "mahaprasad-spiritual-food",
    title: "Mahaprasad: The Sacred Offering and Its Significance",
    excerpt:
      "Learn about the spiritual and cultural importance of Mahaprasad, the blessed food offering from the Jagannath Temple.",
    author: "Amit Patel",
    date: "April 5, 2026",
    category: "Cuisine",
    image: MAHAPRASAD_IMAGE,
    readTime: "5 min",
    featured: false,
  },
  {
    id: 4,
    slug: "puri-beach-getaway",
    title: "Puri Beach: A Hidden Paradise Awaits",
    excerpt:
      "Experience the serene beauty of Puri Beach, where golden sands meet ancient traditions and modern luxury.",
    author: "Sarah Johnson",
    date: "February 28, 2024",
    category: "Travel",
    image:
      "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=80&w=1200",
    readTime: "7 min",
    featured: false,
  },
  {
    id: 5,
    slug: "luxury-hospitality-puri",
    title: "Redefining Luxury: The Victoria Grand Experience",
    excerpt:
      "Explore how Victoria Grand combines royal heritage with contemporary comfort to create unforgettable stays.",
    author: "Vikram Singh",
    date: "February 20, 2024",
    category: "Hospitality",
    image:
      "https://images.unsplash.com/photo-1566073771259-6a8506099945?q=80&w=1200",
    readTime: "9 min",
    featured: true,
  },
];

export function BlogListing() {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");

  const categories = [
    "All",
    "Heritage",
    "Culture",
    "Cuisine",
    "Travel",
    "Hospitality",
    "Nature",
  ];

  const filteredPosts = blogPosts.filter((post) => {
    const matchesSearch =
      post.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      post.excerpt.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory =
      selectedCategory === "All" || post.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const featuredPosts = filteredPosts.filter((post) => post.featured);
  const regularPosts = filteredPosts.filter((post) => !post.featured);

  return (
    <section className="relative py-16 md:py-24 bg-cream overflow-hidden">
      {/* Royal Corner Ornaments */}
      <RoyalCornerOrnament
        position="top-left"
        color="#767545"
        size="lg"
        className="top-6 left-6 md:top-8 md:left-8 opacity-15 hidden md:block"
      />
      <RoyalCornerOrnament
        position="bottom-right"
        color="#767545"
        size="lg"
        className="bottom-6 right-6 md:bottom-8 md:right-8 opacity-15 hidden md:block"
      />

      <div className="container mx-auto px-6">
        {/* Search and Filter */}
        <div className="max-w-4xl mx-auto mb-16">
          {/* Search Bar */}
          <div className="relative mb-8">
            <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-olive/40" />
            <Input
              type="text"
              placeholder="Search articles..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-12 pr-4 py-3 bg-white border-2 border-olive/20 focus:border-ochre rounded-lg text-olive placeholder-olive/40"
            />
          </div>

          {/* Category Filter */}
          <div className="flex flex-wrap gap-2">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-4 py-2 rounded-full font-sans text-sm tracking-wide transition-all duration-300 ${selectedCategory === category
                  ? "bg-ochre text-white"
                  : "bg-white border-2 border-olive/20 text-olive hover:border-ochre hover:text-ochre"
                  }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        {/* Featured Posts Grid */}
        {featuredPosts.length > 0 && (
          <>
            <div className="mb-8">
              <h2 className="font-serif text-3xl md:text-4xl text-olive-dark tracking-tight">
                Featured Stories
              </h2>
              <RoyalDivider color="#c1893e" className="mt-4 mb-8" />
            </div>

            <div className="grid md:grid-cols-2 gap-8 mb-16">
              {featuredPosts.slice(0, 2).map((post) => (
                <Link
                  href={`/blog/${post.slug}`}
                  key={post.id}
                  className="group"
                >
                  <div className="relative overflow-hidden rounded-lg mb-4">
                    <div className="relative aspect-video overflow-hidden">
                      <Image
                        src={post.image}
                        alt={post.title}
                        fill
                        className="object-cover transition-transform duration-700 group-hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-olive-dark/10 group-hover:bg-olive-dark/20 transition-colors duration-300" />
                    </div>
                    <div className="absolute top-4 right-4 bg-ochre text-white px-3 py-1 rounded-full font-sans text-xs font-semibold tracking-widest">
                      {post.category}
                    </div>
                    <div className="absolute top-4 left-4 bg-white/90 text-olive px-3 py-1 rounded-full font-sans text-xs font-semibold">
                      Featured
                    </div>
                  </div>

                  <h3 className="font-serif text-2xl text-olive-dark mb-3 group-hover:text-ochre transition-colors duration-300">
                    {post.title}
                  </h3>

                  <p className="text-olive/70 text-sm mb-4 line-clamp-2">
                    {post.excerpt}
                  </p>

                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4 text-xs text-olive/60 font-sans">
                      <div className="flex items-center gap-1">
                        <Calendar className="w-4 h-4" />
                        <span>{post.date}</span>
                      </div>
                      <span>{post.readTime}</span>
                    </div>
                    <ArrowUpRight className="w-5 h-5 text-ochre opacity-0 group-hover:opacity-100 transition-all duration-300 transform group-hover:translate-x-1" />
                  </div>
                </Link>
              ))}
            </div>
          </>
        )}

        {/* Regular Posts Grid */}
        {regularPosts.length > 0 && (
          <>
            <div className="mb-8">
              <h2 className="font-serif text-3xl md:text-4xl text-olive-dark tracking-tight">
                {featuredPosts.length > 0 ? "Latest Articles" : "All Articles"}
              </h2>
              <RoyalDivider color="#c1893e" className="mt-4 mb-8" />
            </div>

            <div className="grid md:grid-cols-3 gap-8">
              {regularPosts.map((post) => (
                <Link
                  href={`/blog/${post.slug}`}
                  key={post.id}
                  className="group"
                >
                  <div className="relative overflow-hidden rounded-lg mb-4">
                    <div className="relative aspect-video overflow-hidden">
                      <Image
                        src={post.image}
                        alt={post.title}
                        fill
                        className="object-cover transition-transform duration-700 group-hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-olive-dark/10 group-hover:bg-olive-dark/20 transition-colors duration-300" />
                    </div>
                    <div className="absolute top-4 right-4 bg-ochre text-white px-3 py-1 rounded-full font-sans text-xs font-semibold tracking-widest">
                      {post.category}
                    </div>
                  </div>

                  <h3 className="font-serif text-xl text-olive-dark mb-2 group-hover:text-ochre transition-colors duration-300 line-clamp-2">
                    {post.title}
                  </h3>

                  <p className="text-olive/70 text-sm mb-4 line-clamp-2">
                    {post.excerpt}
                  </p>

                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2 text-xs text-olive/60 font-sans">
                      <div className="flex items-center gap-1">
                        <User className="w-3 h-3" />
                        <span>{post.author}</span>
                      </div>
                    </div>
                    <span className="text-xs text-olive/60">
                      {post.readTime}
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          </>
        )}

        {/* No Results */}
        {filteredPosts.length === 0 && (
          <div className="text-center py-16">
            <p className="font-sans text-xl text-olive/60">
              No articles found matching your search.
            </p>
            <Button
              onClick={() => {
                setSearchTerm("");
                setSelectedCategory("All");
              }}
              className="mt-6 bg-ochre text-white hover:bg-ochre-dark"
            >
              Clear Filters
            </Button>
          </div>
        )}
      </div>
    </section>
  );
}
