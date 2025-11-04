import { TestBed } from '@angular/core/testing';

import { AudioTherapyService } from './audio-therapy-service';
import { AudioTherapy } from './audio-therapy/audio-therapy';

describe('AudioTherapy', () => {
  let service: AudioTherapy;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(AudioTherapy);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
