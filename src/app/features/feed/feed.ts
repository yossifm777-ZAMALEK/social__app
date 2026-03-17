import { Component } from '@angular/core';
import { SideLeftComponent } from './component/side-left/side-left.component';
import { SideRightComponent } from './component/side-right/side-right.component';
import { FeedSecComponent } from './component/feed-sec/feed-sec.component';

@Component({
  selector: 'app-feed',
  imports: [SideLeftComponent,SideRightComponent,FeedSecComponent],
  templateUrl: './feed.html',
  styleUrl: './feed.css',
})
export class Feed {

}
