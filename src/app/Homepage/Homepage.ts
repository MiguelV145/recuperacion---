import { ChangeDetectionStrategy, Component } from '@angular/core';

@Component({
  selector: 'app-homepage',
  imports: [],
  templateUrl: './Homepage.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Homepage { }
