import { Component, input } from '@angular/core';
import { Post } from '../../interfaces/posts.interfaces';

@Component({
  selector: 'posts',
  imports: [],
  templateUrl: './posts.component.html',
  styleUrl: './posts.component.css',
})
export class PostsComponent {

  public posts = input<Post[]>([]);


}
