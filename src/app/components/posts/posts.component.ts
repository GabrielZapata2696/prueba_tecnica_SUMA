import { Component, computed, effect, input, signal } from '@angular/core';
import { Post } from '../../interfaces/posts.interfaces';

@Component({
  selector: 'posts',
  standalone: true,
  imports: [],
  templateUrl: './posts.component.html',
  styleUrl: './posts.component.css',
})
export class PostsComponent {

  public posts = input<Post[]>([]);

  public filtros = input<string>('All')

  private pageSize = 8;
  private currentLimit = signal(this.pageSize);

  postsFiltrados = computed(() => {
    const posts = this.posts();
    const filtro = this.filtros();

    if (!posts.length) return [];

    if (filtro === 'All') {
      return posts;
    }

    return posts.filter(post =>
      post.category?.toLowerCase() === filtro.toLowerCase()
    );
  });

  visiblePosts = computed(() => {
    return this.postsFiltrados().slice(0, this.currentLimit());
  });

  cargar() {
    this.currentLimit.update(limit => limit + this.pageSize);
  }

  tieneMas() {
    return this.currentLimit() < this.postsFiltrados().length;
  }

  private resetOnFilterChange = effect(() => {
    this.filtros();
    this.currentLimit.set(this.pageSize);
  });

  onImgError(event: Event) {
    const img = event.target as HTMLImageElement;
    img.src = 'https://sumawealth.com/wp-content/uploads/2025/11/Article-3-Website.png';
  }


  redirectTo(linkPost: string) {
    window.location.href = linkPost;
    return;
  }
}
