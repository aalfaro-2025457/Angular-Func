import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-time-converter',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './time-converter.component.html',
  styleUrls: ['./time-converter.component.css']
})
export class TimeConverterComponent {
  inputValue: number | null = null;
  sourceUnit: 'hours' | 'minutes' | 'seconds' | 'milliseconds' = 'hours';
  targetUnit: 'hours' | 'minutes' | 'seconds' | 'milliseconds' = 'minutes';
  conversionResult: number | null = null;
  errorMessage: string = '';

  // Conversion factors relative to 1 second
  private timeRates: Record<string, number> = {
    hours: 3600,
    minutes: 60,
    seconds: 1,
    milliseconds: 0.001
  };

  processConversion = (): void => {
    this.errorMessage = '';
    this.conversionResult = null;

    if (this.inputValue === null || this.inputValue < 0) {
      this.errorMessage = 'Please enter a valid positive number.';
      return;
    }

    if (isNaN(this.inputValue)) {
      this.errorMessage = 'The value entered must be numerical.';
      return;
    }

    // Convert input value to seconds (base unit), then to target unit
    const valueInSeconds = this.inputValue * this.timeRates[this.sourceUnit];
    const finalResult = valueInSeconds / this.timeRates[this.targetUnit];

    // Rounding to 6 decimal places to avoid floating point precision issues
    this.conversionResult = Math.round(finalResult * 1000000) / 1000000;
  };

  resetFields = (): void => {
    this.inputValue = null;
    this.sourceUnit = 'hours';
    this.targetUnit = 'minutes';
    this.conversionResult = null;
    this.errorMessage = '';
  };
}