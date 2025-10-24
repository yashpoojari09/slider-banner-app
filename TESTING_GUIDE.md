# Testing Guide for Modern Image Slider

## Pre-Testing Checklist

Before starting testing, ensure:
- [ ] App is deployed and accessible
- [ ] All files are properly uploaded
- [ ] Environment variables are configured
- [ ] Database is set up and migrated
- [ ] SSL certificate is active

## Testing Environment Setup

### 1. Development Store Setup
1. Create a new development store in Shopify Partners
2. Install your app on the development store
3. Test with different themes (Dawn, Debut, etc.)
4. Test on different devices and browsers

### 2. Test Data Preparation
- Prepare test images (different sizes and formats)
- Create test links for slides
- Set up different configuration scenarios
- Prepare edge case data

## Functional Testing

### 1. Basic Functionality Tests

#### 1.1 Slider Installation
- [ ] App installs without errors
- [ ] Extension appears in theme editor
- [ ] Can be added to sections
- [ ] No console errors on installation

#### 1.2 Image Upload and Display
- [ ] Can upload images for all 5 slides
- [ ] Images display correctly
- [ ] Images are responsive
- [ ] Alt text is properly set
- [ ] Lazy loading works correctly

#### 1.3 Navigation Controls
- [ ] Arrow navigation works
- [ ] Dot navigation works
- [ ] Touch/swipe navigation works
- [ ] Keyboard navigation works
- [ ] Mouse drag navigation works

#### 1.4 Transition Effects
- [ ] Slide transition works
- [ ] Fade transition works
- [ ] Zoom transition works
- [ ] Transitions are smooth
- [ ] No visual glitches

### 2. Configuration Tests

#### 2.1 Autoplay Settings
- [ ] Autoplay works with different speeds
- [ ] Autoplay can be disabled (0 seconds)
- [ ] Autoplay pauses on hover
- [ ] Autoplay pauses when tab is hidden
- [ ] Progress bar shows correctly

#### 2.2 Control Visibility
- [ ] Can hide/show arrows
- [ ] Can hide/show dots
- [ ] Controls respect settings
- [ ] No broken layouts when hidden

#### 2.3 Style Customization
- [ ] All arrow styles work
- [ ] All dot styles work
- [ ] Styles apply correctly
- [ ] No CSS conflicts

### 3. Link Functionality
- [ ] Slide links work correctly
- [ ] Links open in correct window/tab
- [ ] Links work on all devices
- [ ] No broken links

## Responsive Testing

### 1. Desktop Testing
- [ ] Works on Chrome (latest)
- [ ] Works on Firefox (latest)
- [ ] Works on Safari (latest)
- [ ] Works on Edge (latest)
- [ ] Different screen resolutions (1920x1080, 1366x768, etc.)

### 2. Tablet Testing
- [ ] iPad (portrait and landscape)
- [ ] Android tablets
- [ ] Touch navigation works
- [ ] Proper scaling

### 3. Mobile Testing
- [ ] iPhone (various sizes)
- [ ] Android phones
- [ ] Touch gestures work
- [ ] Performance is good
- [ ] No horizontal scrolling

## Performance Testing

### 1. Loading Performance
- [ ] Initial load time < 3 seconds
- [ ] Images load progressively
- [ ] No layout shifts
- [ ] Smooth animations

### 2. Core Web Vitals
- [ ] LCP (Largest Contentful Paint) < 2.5s
- [ ] FID (First Input Delay) < 100ms
- [ ] CLS (Cumulative Layout Shift) < 0.1

### 3. Memory Usage
- [ ] No memory leaks
- [ ] Reasonable memory consumption
- [ ] Cleanup on destroy

## Accessibility Testing

### 1. Keyboard Navigation
- [ ] Tab navigation works
- [ ] Arrow keys work
- [ ] Enter/Space activation works
- [ ] Focus indicators visible
- [ ] No keyboard traps

### 2. Screen Reader Testing
- [ ] Proper ARIA labels
- [ ] Logical tab order
- [ ] Descriptive alt text
- [ ] Status announcements

### 3. Visual Accessibility
- [ ] High contrast mode support
- [ ] Color contrast ratios meet WCAG AA
- [ ] Reduced motion support
- [ ] Scalable text

## Browser Compatibility Testing

### 1. Modern Browsers
- [ ] Chrome 90+
- [ ] Firefox 88+
- [ ] Safari 14+
- [ ] Edge 90+

### 2. Mobile Browsers
- [ ] iOS Safari 14+
- [ ] Chrome Mobile 90+
- [ ] Samsung Internet 13+
- [ ] Firefox Mobile 88+

## Error Handling Testing

### 1. Invalid Data
- [ ] Handles missing images gracefully
- [ ] Handles invalid settings
- [ ] Handles malformed data
- [ ] Shows appropriate error messages

### 2. Network Issues
- [ ] Handles slow connections
- [ ] Handles connection timeouts
- [ ] Handles failed image loads
- [ ] Graceful degradation

### 3. JavaScript Errors
- [ ] Handles missing dependencies
- [ ] Handles DOM errors
- [ ] Handles event errors
- [ ] No console errors

## Theme Compatibility Testing

### 1. Popular Themes
- [ ] Dawn theme
- [ ] Debut theme
- [ ] Brooklyn theme
- [ ] Narrative theme
- [ ] Supply theme

### 2. Custom Themes
- [ ] Test with custom CSS
- [ ] Test with different layouts
- [ ] Test with different color schemes
- [ ] No CSS conflicts

## Edge Case Testing

### 1. Single Slide
- [ ] Works with only one slide
- [ ] Hides navigation controls
- [ ] No autoplay
- [ ] Proper placeholder

### 2. No Images
- [ ] Shows placeholder
- [ ] No JavaScript errors
- [ ] Proper messaging
- [ ] Graceful handling

### 3. Large Images
- [ ] Handles large file sizes
- [ ] Proper optimization
- [ ] Good performance
- [ ] No memory issues

## Security Testing

### 1. Input Validation
- [ ] Validates image uploads
- [ ] Sanitizes user inputs
- [ ] Prevents XSS attacks
- [ ] Validates URLs

### 2. Data Protection
- [ ] No sensitive data exposure
- [ ] Proper error handling
- [ ] Secure communications
- [ ] Privacy compliance

## User Experience Testing

### 1. Usability
- [ ] Intuitive controls
- [ ] Clear visual feedback
- [ ] Smooth interactions
- [ ] Easy configuration

### 2. Performance
- [ ] Smooth animations
- [ ] Responsive interactions
- [ ] No lag or stuttering
- [ ] Good perceived performance

## Testing Tools

### 1. Browser DevTools
- Console for errors
- Network tab for performance
- Lighthouse for audits
- Accessibility tab

### 2. Testing Tools
- **Lighthouse**: Performance and accessibility
- **WebPageTest**: Performance analysis
- **axe DevTools**: Accessibility testing
- **BrowserStack**: Cross-browser testing

### 3. Mobile Testing
- **Chrome DevTools**: Mobile simulation
- **Real devices**: Physical testing
- **BrowserStack**: Mobile device testing

## Test Scenarios

### Scenario 1: New Store Setup
1. Install app on fresh store
2. Add slider to homepage
3. Upload 3 test images
4. Configure basic settings
5. Verify everything works

### Scenario 2: Existing Store Integration
1. Install on store with existing content
2. Add slider to product page
3. Test with existing theme
4. Verify no conflicts
5. Check performance impact

### Scenario 3: Mobile-First Testing
1. Test on mobile device
2. Verify touch interactions
3. Check responsive design
4. Test performance
5. Verify accessibility

## Bug Reporting

### 1. Bug Report Template
```
**Bug Title**: Brief description
**Severity**: Critical/High/Medium/Low
**Steps to Reproduce**:
1. Step 1
2. Step 2
3. Step 3

**Expected Result**: What should happen
**Actual Result**: What actually happens
**Environment**: Browser, device, theme
**Screenshots**: If applicable
```

### 2. Testing Log
Keep a log of:
- Test cases executed
- Bugs found
- Performance metrics
- Browser compatibility
- Device compatibility

## Sign-off Checklist

Before considering testing complete:
- [ ] All functional tests pass
- [ ] All responsive tests pass
- [ ] All accessibility tests pass
- [ ] All performance tests pass
- [ ] All browser compatibility tests pass
- [ ] All edge cases handled
- [ ] No critical bugs
- [ ] Documentation updated
- [ ] Ready for App Store submission

---

*This testing guide ensures your Modern Image Slider app meets high quality standards before App Store submission.*
