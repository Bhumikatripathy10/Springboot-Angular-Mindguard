import { TestBed } from '@angular/core/testing';

import { Calendarservice } from './calendarservice';

describe('Calendarservice', () => {
  let service: Calendarservice;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(Calendarservice);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
