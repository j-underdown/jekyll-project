module Jekyll
  class TagPageGenerator < Generator
    safe true

    def generate(site)
      counts = site.tags.values.map(&:size)
      min_count = counts.min || 1
      max_count = counts.max || 1

      site.config['tag_cloud'] = site.tags.map do |tag, posts|
        weight =
          if max_count == min_count
            3
          else
            (((posts.size - min_count).to_f / (max_count - min_count)) * 4).round + 1
          end

        {
          'name' => tag,
          'slug' => Jekyll::Utils.slugify(tag.downcase),
          'count' => posts.size,
          'weight' => weight
        }
      end.sort_by { |entry| [-entry['count'], entry['name'].downcase] }

      site.tags.each_key do |tag|
        tag_slug = Jekyll::Utils.slugify(tag.downcase)
        site.pages << TagPage.new(site, site.source, File.join('tags', tag_slug), tag, site.tags[tag])
      end
    end
  end

  class TagPage < Page
    def initialize(site, base, dir, tag, posts)
      @site = site
      @base = base
      @dir  = dir
      @name = "index.html"

      self.process(@name)
      self.read_yaml(File.join(base, '_layouts'), 'tag_page.html')
      self.data['tag'] = tag
      self.data['title'] = "Tag: #{tag}"
      self.data['posts'] = posts
    end
  end
end
