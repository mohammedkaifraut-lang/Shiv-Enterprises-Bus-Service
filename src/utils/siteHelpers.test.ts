import test from 'node:test';
import assert from 'node:assert/strict';
import { DATA } from '../config/siteData';
import {
  sanitizeFactValue,
  formatPhoneForTel,
  formatPhoneForWhatsApp,
  buildWhatsAppUrl,
  formatEmailAddress,
  buildMailtoUrl,
  splitBilingualName,
  buildGoogleMapsEmbedUrl,
  buildDirectionsUrl,
  parseCounterSpec,
  getVisibleSections,
  validateAndBuildEnquiry,
  buildCollegeWhatsAppMessage,
} from './siteHelpers';

test('sanitizeFactValue strips brackets and filters out e.g. placeholders', () => {
  assert.equal(sanitizeFactValue('[Mr. Sagar Kakade]'), 'Mr. Sagar Kakade');
  assert.equal(sanitizeFactValue('[e.g. Mon-Sat, 8:00 AM - 8:00 PM]'), '');
  assert.equal(sanitizeFactValue('   '), '');
});

test('phone formatting produces valid tel and WhatsApp numbers', () => {
  assert.equal(formatPhoneForTel('+91 99704 56805'), '+919970456805');
  assert.equal(formatPhoneForWhatsApp('+91 99704 56805'), '919970456805');
  assert.equal(formatPhoneForTel('   '), '');
  assert.equal(formatPhoneForWhatsApp('   '), '');
  assert.equal(buildWhatsAppUrl('', 'Hello'), '');
  const waUrl = buildWhatsAppUrl('+91 99704 56805', 'Hello Shiv Enterprises Bus Services');
  assert.equal(waUrl, 'https://wa.me/919970456805?text=Hello%20Shiv%20Enterprises%20Bus%20Services');
});

test('email formatting produces valid mailto URLs without whitespace', () => {
  assert.equal(formatEmailAddress('sagarkakade1212@gmail.com'), 'sagarkakade1212@gmail.com');
  assert.equal(formatEmailAddress('Shiv Enterprises 12012@gmail.com'), 'ShivEnterprises12012@gmail.com');
  assert.equal(buildMailtoUrl('sagarkakade1212@gmail.com'), 'mailto:sagarkakade1212@gmail.com');
  assert.equal(buildMailtoUrl('shiventerprises12012@gmail.com'), 'mailto:shiventerprises12012@gmail.com');
  assert.equal(buildMailtoUrl('   '), '');
});

test('splitBilingualName separates English and Devanagari lines cleanly', () => {
  const result = splitBilingualName(
    'Pimpri Chinchwad University\nपिंपरी चिंचवाड़ यूनिवर्सिटी'
  );
  assert.equal(result.primaryName, 'Pimpri Chinchwad University');
  assert.equal(result.secondaryName, 'पिंपरी चिंचवाड़ यूनिवर्सिटी');
});

test('buildGoogleMapsEmbedUrl falls back to query embed for short maps.app.goo.gl links', () => {
  const url = buildGoogleMapsEmbedUrl(
    'Pimpri Chinchwad University\nपिंपरी चिंचवाड़ यूनिवर्सिटी',
    'https://maps.app.goo.gl/SnxnZgVEiDrnRgbX8?g_st=aw'
  );
  assert.ok(url.startsWith('https://www.google.com/maps?q='));
  assert.ok(url.endsWith('&output=embed'));
  assert.ok(url.includes('Pimpri%20Chinchwad%20University'));
});

test('buildDirectionsUrl builds live location and fallback Google Maps directions URLs', () => {
  const fallback = buildDirectionsUrl('Pimpri Chinchwad University');
  assert.equal(
    fallback,
    'https://www.google.com/maps/dir/?api=1&destination=Pimpri%20Chinchwad%20University%2C%20Pune'
  );

  const withCoords = buildDirectionsUrl('Pimpri Chinchwad University', {
    latitude: 18.735,
    longitude: 73.675,
  });
  assert.ok(withCoords.includes('origin=18.735%2C73.675'));
});

test('parseCounterSpec extracts target numbers and suffixes accurately', () => {
  const years = parseCounterSpec('12');
  assert.equal(years.hasValue, true);
  assert.equal(years.targetNumber, 12);
  assert.equal(years.suffix, '');

  const buses = parseCounterSpec('21+ Buses');
  assert.equal(buses.hasValue, true);
  assert.equal(buses.targetNumber, 21);
  assert.equal(buses.suffix, '+ Buses');

  const empty = parseCounterSpec('');
  assert.equal(empty.hasValue, false);
});

test('getVisibleSections enforces Honesty Rules on DATA', () => {
  const visibility = getVisibleSections(DATA);
  assert.equal(visibility.showYearsCounter, true);
  assert.equal(visibility.showBusesCounter, true);
  assert.equal(visibility.showHeroSafetyRow, false);
  assert.equal(visibility.showOurBusesSection, false);
  assert.equal(visibility.showTestimonialsSection, false);
  assert.equal(visibility.showOfficeTimings, false);
  assert.equal(visibility.showCollegesSection, true);
  assert.equal(visibility.colleges.length, 6);
});

test('validateAndBuildEnquiry enforces required fields and builds WhatsApp payload', () => {
  const invalid = validateAndBuildEnquiry(
    { name: '', phone: '123', tripOrCollege: '', message: '' },
    DATA.COMPANY_NAME
  );
  assert.equal(invalid.valid, false);
  assert.ok(invalid.errors.name);
  assert.ok(invalid.errors.phone);
  assert.ok(invalid.errors.tripOrCollege);

  const valid = validateAndBuildEnquiry(
    {
      name: 'Rahul Patil',
      phone: '9876543210',
      tripOrCollege: 'Pimpri Chinchwad University',
      message: 'Need monthly pass from Talegaon',
    },
    DATA.COMPANY_NAME
  );
  assert.equal(valid.valid, true);
  assert.ok(valid.whatsappMessage?.includes('Rahul Patil'));
  assert.ok(valid.whatsappMessage?.includes('Pimpri Chinchwad University'));
});

test('buildCollegeWhatsAppMessage references the chosen college', () => {
  const msg = buildCollegeWhatsAppMessage(DATA.COLLEGES[0], DATA.COMPANY_NAME);
  assert.ok(msg.includes('Pimpri Chinchwad University'));
  assert.ok(msg.includes('Shiv Enterprises Bus Services'));
});
