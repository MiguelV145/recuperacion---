import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink } from "@angular/router";

@Component({
  selector: 'app-narbar',
  imports: [RouterLink],
  templateUrl: './Narbar.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Narbar { }
