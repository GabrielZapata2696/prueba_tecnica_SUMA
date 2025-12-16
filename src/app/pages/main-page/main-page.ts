import { Component, computed, inject, signal } from '@angular/core';
import { MenuBarComponent } from "../../components/menu-bar/menu-bar.component";
import { HeroComponent } from '../../components/hero/hero.component';
import { BlogComponent } from "../../components/blog/blog.component";
import { FiltrosComponent } from "../../components/filtros/filtros.component";
import { PostsComponent } from "../../components/posts/posts.component";
import { SubscripcionEmailComponent } from "../../components/subscripcion-email/subscripcion-email.component";
import { Footer } from "../../components/footer/footer";
import { rxResource } from '@angular/core/rxjs-interop';
import { PostsService } from '../../services/posts.service';


@Component({
  selector: 'app-main-page',
  imports: [MenuBarComponent, HeroComponent, BlogComponent, FiltrosComponent, PostsComponent, SubscripcionEmailComponent, Footer],
  templateUrl: './main-page.html',
  styleUrl: './main-page.css',
})
export class MainPage {

  private postsService = inject(PostsService);

  public filtro = signal<string>('All');

  postsResource = rxResource({
    stream: () => {
      return this.postsService.consultarPosts();
    },
  });

  categorias = computed(() => {
    const posts = this.postsResource.value();

    if (!posts?.length) return ['All'];

    const categorias = Array.from(
      new Set(
        posts.map(post => post.category).filter(Boolean)
      )
    );

    return ['All', ...categorias];
  });



}
