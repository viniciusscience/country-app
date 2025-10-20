import { ChangeDetectionStrategy, Component } from '@angular/core';
import { CountrySearchInputComponent } from "../../../shared/components/country-search-input/country-search-input.component";
import { CountryListComponent } from "../../../shared/components/country-list/country-list.component";

@Component({
  selector: 'app-by-capital',
  imports: [CountrySearchInputComponent, CountryListComponent],
  templateUrl: './by-capital.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ByCapitalComponent { 

  onSearch(value: string) {
    console.log({ value });
  }
}
