import { Component, ViewChild } from '@angular/core';
import { IgxToggleDirective } from 'igniteui-angular';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent {
  title = 'kb4508-app1';
  @ViewChild(IgxToggleDirective, { static: true })
  public toggle: IgxToggleDirective;

  public toggleContent() {
    if (this.toggle.collapsed) {
      this.toggle.open();
    } else {
      this.toggle.close();
    }
  }

  onToggleAppended(event) {
    console.log("Content appended!");
    console.log(event);
  }

  onToggleOpened(event) {
    console.log("Toggle opened!");
    console.log(event);
  }

  onToggleClosed(event) {
    console.log("Toggle closing!");
    console.log(event);
  }
}
