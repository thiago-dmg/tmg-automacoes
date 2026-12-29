import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { DemoChatService } from '../../../application/demo-chat.service';

@Component({
  selector: 'app-tina-detail-page',
  imports: [RouterLink],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './tina-detail.page.html',
  styleUrl: './tina-detail.page.css',
})
export class TinaDetailPage {
  private readonly demoChat = inject(DemoChatService);

  protected openTinaChat(): void {
    this.demoChat.open();
  }
}
