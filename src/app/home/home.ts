import { ChangeDetectionStrategy, Component, viewChild } from '@angular/core';
import { IgxToggleDirective, ToggleViewEventArgs } from '@infragistics/igniteui-angular/directives';

@Component({
  selector: 'app-home',
  templateUrl: './home.html',
  styleUrl: './home.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [IgxToggleDirective],
})
export class Home {
  private readonly toggle = viewChild.required(IgxToggleDirective);

  protected toggleContent(): void {
    const toggle = this.toggle();
    if (toggle.collapsed) {
      toggle.open({ modal: false });
    } else {
      toggle.close();
    }
  }

  // 各イベントの引数は ToggleViewEventArgs。
  protected onToggleAppended(event: ToggleViewEventArgs): void {
    console.log('Content appended!');
    console.log(event);
  }

  protected onToggleOpened(event: ToggleViewEventArgs): void {
    console.log('Toggle opened!');
    console.log(event);
  }

  protected onToggleClosed(event: ToggleViewEventArgs): void {
    console.log('Toggle closed!');
    console.log(event);
  }
}
