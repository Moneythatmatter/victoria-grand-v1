"use client";

import Link from "next/link";
import Image from "next/image";
import { Calendar, ArrowUpRight } from "lucide-react";
import { RoyalDivider } from "@/components/royal-corner-ornament";
import { MAHAPRASAD_IMAGE, JAGANNATH_TEMPLE_IMAGE } from "@/lib/heritage-images";

const allPosts = [
  {
    id: 26,
    slug: "celebrating-new-year-in-puri-best-places-to-visit-and-things-to-do",
    title: "Celebrating New Year in Puri: Best Places to Visit and Things to Do",
    date: "December 19, 2026",
    category: "Travel",
    image: "/assets/blog/celebrating-new-year-in-puri-best-places-to-visit-and-things-to-do.jpg",
  },
  {
    id: 25,
    slug: "raghurajpur-heritage-village-pattachitra-art-gotipua-dance-artisan-workshops",
    title:
      "Raghurajpur Heritage Village: A Complete Travel Guide to Pattachitra Art, Gotipua Dance & Artisan Workshops",
    date: "December 4, 2026",
    category: "Heritage",
    image: "/assets/blog/raghurajpur-heritage-village-pattachitra-art-gotipua-dance-artisan-workshops.jpg",
  },
  {
    id: 24,
    slug: "cyclone-alert-in-puri-what-travellers-should-know-before-planning-their-visit",
    title:
      "Cyclone Alert in Puri: What Travellers Should Know Before Planning Their Visit",
    date: "November 21, 2026",
    category: "Travel",
    image: "/assets/blog/cyclone-alert-in-puri-what-travellers-should-know-before-planning-their-visit.jpg",
  },
  {
    id: 23,
    slug: "puri-during-kartik-purnima-2026-explore-the-spiritual-beauty-of-jagannath-dham",
    title:
      "Puri During Kartik Purnima 2026: Explore the Spiritual Beauty of Jagannath Dham",
    date: "November 16, 2026",
    category: "Heritage",
    image: "/assets/blog/puri-during-kartik-purnima-2026-explore-the-spiritual-beauty-of-jagannath-dham.jpg",
  },
  {
    id: 22,
    slug: "puri-in-the-rain-how-chunara-sevayats-carry-the-sacred-bana-to-the-top-of-jagannath-temple",
    title:
      "Puri in the Rain: How Chunara Sevayats Carry the Sacred Bana to the Top of Jagannath Temple",
    date: "November 3, 2026",
    category: "Heritage",
    image: "/assets/blog/puri-in-the-rain-how-chunara-sevayats-carry-the-sacred-bana-to-the-top-of-jagannath-temple.jpg",
  },
  {
    id: 21,
    slug: "gaja-lakshmi-puja-2026-date-rituals-significance-odisha",
    title:
      "Gaja Lakshmi Puja 2026: Date, Rituals and Significance of the Festival in Odisha",
    date: "October 24, 2026",
    category: "Heritage",
    image: "/assets/blog/gaja-lakshmi-puja-2026-date-rituals-significance-odisha.jpg",
  },
  {
    id: 20,
    slug: "puri-konark-chilika-3-day-winter-trip-plan",
    title: "Puri, Konark and Chilika: A 3-Day Winter Trip Plan",
    date: "October 17, 2026",
    category: "Travel",
    image: "/assets/blog/puri-konark-chilika-3-day-winter-trip-plan.jpg",
  },
  {
    id: 19,
    slug: "why-cant-you-hear-the-sea-inside-jagannath-temple",
    title: "Why Can’t You Hear the Sea Inside Jagannath Temple? The Story of Meghanada Pacheri",
    date: "October 12, 2026",
    category: "Heritage",
    image: "/assets/blog/why-cant-you-hear-the-sea-inside-jagannath-temple.jpg",
  },
  {
    id: 18,
    slug: "why-stay-in-a-boutique-hotel-in-puri-instead-of-a-large-resort",
    title: "Why Stay in a Boutique Hotel in Puri Instead of a Large Resort?",
    date: "October 3, 2026",
    category: "Hospitality",
    image: "/assets/blog/why-stay-in-a-boutique-hotel-in-puri-instead-of-a-large-resort.jpg",
  },
  {
    id: 17,
    slug: "traveling-to-puri-complete-weather-guide",
    title: "Traveling to Puri? Complete Weather Guide Before Your Trip: Best Time to Visit, What to Pack & Things to Do",
    date: "September 26, 2026",
    category: "Travel",
    image: "/assets/blog/traveling-to-puri-complete-weather-guide.jpg",
  },
  {
    id: 16,
    slug: "5-interesting-facts-about-puri-you-need-to-know-before-you-visit",
    title: "5 Interesting Facts About Puri You Need to Know Before You Visit",
    date: "September 17, 2026",
    category: "Heritage",
    image: "/assets/blog/5-interesting-facts-about-puri-you-need-to-know-before-you-visit.jpg",
  },
  {
    id: 15,
    slug: "chandan-hazuri-road-puri-best-kept-stay-secret",
    title: "At the Crossroads of Faith & Sea: Why Chandan Hazuri Road Is Puri's Best-Kept Stay Secret",
    date: "September 12, 2026",
    category: "Hospitality",
    image: "/assets/blog/chandan-hazuri-road-puri-best-kept-stay-secret.jpg",
  },
  {
    id: 14,
    slug: "the-story-of-janmashtami-krishna-to-jagannath",
    title: "The Story of Janmashtami: From Krishna's Birth to the Divine Form of Jagannath",
    date: "September 4, 2026",
    category: "Heritage",
    image: "/assets/blog/the-story-of-janmashtami-krishna-to-jagannath.jpg",
  },
  {
    id: 13,
    slug: "travelling-to-puri-for-rakhi-purnima",
    title: "Travelling to Puri for Rakhi Purnima? How to Plan a Comfortable Jagannath Temple Trip",
    date: "August 27, 2026",
    category: "Travel",
    image: "/assets/blog/travelling-to-puri-for-rakhi-purnima.jpg",
  },
  {
    id: 12,
    slug: "best-boutique-hotel-in-puri-for-jhulana-jatra",
    title: "Best Boutique Hotel in Puri for Jhulana Jatra: Why Choose Victoria Grand Hotel?",
    date: "August 22, 2026",
    category: "Hospitality",
    image: "/assets/blog/best-boutique-hotel-in-puri-for-jhulana-jatra.jpg",
  },
  {
    id: 11,
    slug: "jagannath-temple-puri-darshan-guide",
    title: "Jagannath Temple Puri Darshan Guide: Everything First-Time Visitors Should Know",
    date: "August 17, 2026",
    category: "Heritage",
    image: JAGANNATH_TEMPLE_IMAGE,
  },
  {
    id: 10,
    slug: "blue-flag-beach-vs-golden-beach-puri",
    title: "Blue Flag Beach vs Golden Beach: Which One Should You Visit in Puri?",
    date: "August 8, 2026",
    category: "Travel",
    image: "/assets/blog/blue-flag-beach-vs-golden-beach-puri.png",
  },
  {
    id: 9,
    slug: "post-ratha-yatra-travel-guide-puri",
    title: "Your Post-Ratha Yatra Travel Guide: Boutique Stays, Beaches & Temple Experiences",
    date: "July 28, 2026",
    category: "Travel",
    image: "/assets/blog/post-ratha-yatra-travel-guide-puri.png",
  },
  {
    id: 8,
    slug: "boutique-luxury-puri-ratha-yatra-stay",
    title: "Boutique Luxury Meets Sacred Puri: Where to Stay for Ratha Yatra",
    date: "July 19, 2026",
    category: "Hospitality",
    image: "/assets/blog/boutique-luxury-puri-ratha-yatra-stay.webp",
  },
  {
    id: 7,
    slug: "rath-yatra-route-puri-explained",
    title: "Rath Yatra Route in Puri Explained: The Journey Along Bada Danda",
    date: "July 15, 2026",
    category: "Heritage",
    image: "/assets/images/spiritual-rath-yatra.png",
  },
  {
    id: 1,
    slug: "jagannath-temple-spiritual-journey",
    title: "The Spiritual Journey: Understanding Jagannath Temple",
    date: "March 15, 2024",
    category: "Heritage",
    image: JAGANNATH_TEMPLE_IMAGE,
  },
  {
    id: 2,
    slug: "applique-art-odisha-craft",
    title: "The Art of Appliqué: Odisha's Living Heritage",
    date: "March 10, 2024",
    category: "Culture",
    image: "https://images.unsplash.com/photo-1578749556568-bc2c40e68b61?q=80&w=600",
  },
  {
    id: 3,
    slug: "mahaprasad-spiritual-food",
    title: "Mahaprasad: The Sacred Offering and Its Significance",
    date: "April 5, 2026",
    category: "Cuisine",
    image: MAHAPRASAD_IMAGE,
  },
  {
    id: 4,
    slug: "puri-beach-getaway",
    title: "Puri Beach: A Hidden Paradise Awaits",
    date: "February 28, 2024",
    category: "Travel",
    image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=80&w=600",
  },
  {
    id: 5,
    slug: "luxury-hospitality-puri",
    title: "Redefining Luxury: The Victoria Grand Experience",
    date: "February 20, 2024",
    category: "Hospitality",
    image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?q=80&w=600",
  },
  {
    id: 6,
    slug: "chilika-lake-biodiversity",
    title: "Chilika Lake: Nature's Sanctuary",
    date: "February 12, 2024",
    category: "Nature",
    image: "https://images.unsplash.com/photo-1439066615861-d1af74d74000?q=80&w=600",
  },
];

export function RelatedPosts({ slug }: { slug: string }) {
  const currentPost = allPosts.find((post) => post.slug === slug);
  const related = allPosts
    .filter((post) => post.slug !== slug && post.category === currentPost?.category)
    .slice(0, 3);

  if (related.length === 0) return null;

  return (
    <section className="relative py-16 md:py-24 bg-olive-dark overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="max-w-6xl mx-auto">
          {/* Section Header */}
          <div className="mb-12">
            <h2 className="font-serif text-4xl text-cream mb-4">Related Articles</h2>
            <RoyalDivider color="#c1893e" className="mt-6" />
          </div>

          {/* Posts Grid */}
          <div className="grid md:grid-cols-3 gap-8">
            {related.map((post) => (
              <Link href={`/blog/${post.slug}`} key={post.id} className="group">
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

                <h3 className="font-serif text-lg text-cream mb-2 group-hover:text-ochre transition-colors duration-300 line-clamp-2">
                  {post.title}
                </h3>

                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-1 text-xs text-cream/60 font-sans">
                    <Calendar className="w-4 h-4" />
                    <span>{post.date}</span>
                  </div>
                  <ArrowUpRight className="w-4 h-4 text-ochre opacity-0 group-hover:opacity-100 transition-all duration-300 transform group-hover:translate-x-0.5" />
                </div>
              </Link>
            ))}
          </div>

          {/* View All Link */}
          <div className="text-center mt-12">
            <Link href="/blog" className="inline-flex items-center gap-2 px-6 py-3 bg-ochre text-white hover:bg-ochre-dark transition-colors font-sans tracking-widest uppercase text-sm font-semibold rounded-lg">
              View All Articles
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
