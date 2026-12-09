import React from 'react';
import type { LocaleCode } from '../../utils/formatting';
import { categoryLabel, formatBlogDate, postPath, type BlogPost } from '../../data/blogPosts';

/*
 * One post in a list. The title is the card's only link (a plain <a>, so the post page always
 * loads server-rendered) and is stretched over the whole card.
 */
export function BlogCard({ post, locale, featured = false }: { post: BlogPost; locale: LocaleCode; featured?: boolean }) {
  const img = post.thumbnail ?? post.image;
  const foreign = post.locale !== locale;
  return (
    <article
      lang={foreign ? post.locale : undefined}
      className={`group relative flex h-full flex-col overflow-hidden rounded-2xl border border-line bg-surface transition-[border-color,transform] duration-300 ease-out hover:-translate-y-0.5 hover:border-line-strong focus-within:ring-2 focus-within:ring-violet/60 ${
        featured ? 'md:flex-row' : ''
      }`}
    >
      <div className={`relative overflow-hidden bg-soft ${featured ? 'aspect-[16/9] md:aspect-auto md:w-[56%] md:shrink-0' : 'aspect-[29/20]'}`}>
        {img && (
          <img
            src={featured && post.image ? post.image.src : img.src}
            width={featured && post.image ? post.image.width : img.width}
            height={featured && post.image ? post.image.height : img.height}
            alt=""
            loading={featured ? 'eager' : 'lazy'}
            decoding="async"
            className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
          />
        )}
      </div>
      <div className={`flex flex-1 flex-col ${featured ? 'p-6 md:p-9' : 'p-5'}`}>
        <p className="flex flex-wrap items-center gap-x-3 gap-y-1 font-ui text-[12.5px] text-subtle">
          {post.category && <span className="font-semibold text-accent">{categoryLabel(post.category, locale)}</span>}
          <time dateTime={post.date}>{formatBlogDate(post.date, locale)}</time>
          <span>{locale === 'de' ? `${post.readingMinutes} Min. Lesezeit` : `${post.readingMinutes} min read`}</span>
        </p>
        <h3
          className={`mt-3 font-display font-semibold tracking-[-0.02em] text-ink [text-wrap:balance] ${
            featured ? 'text-[1.6rem] leading-[1.15] md:text-[2rem]' : 'text-[1.125rem] leading-[1.3]'
          }`}
        >
          <a href={postPath(post)} className="outline-none after:absolute after:inset-0 after:content-[''] group-hover:text-accent">
            {post.title}
          </a>
        </h3>
        <p className={`mt-3 text-muted ${featured ? 'line-clamp-4 text-[1rem] leading-relaxed' : 'line-clamp-3 text-[14.5px] leading-relaxed'}`}>
          {post.description}
        </p>
      </div>
    </article>
  );
}
