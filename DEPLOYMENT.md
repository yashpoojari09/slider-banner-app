# Deployment Guide for Modern Image Slider

## Prerequisites

Before deploying your app, ensure you have:

- [ ] Shopify Partner account
- [ ] Shopify CLI installed (`npm install -g @shopify/cli`)
- [ ] Node.js 20.10+ installed
- [ ] Git repository set up
- [ ] Domain name and hosting configured
- [ ] SSL certificate for your domain

## Step 1: Environment Setup

### 1.1 Create Shopify App
1. Go to [Shopify Partners Dashboard](https://partners.shopify.com)
2. Click "Create app"
3. Choose "Public app" for App Store listing
4. Fill in app details:
   - App name: "Modern Image Slider"
   - App URL: `https://your-domain.com`
   - Allowed redirection URLs: `https://your-domain.com/api/auth`

### 1.2 Configure App Settings
1. In your app dashboard, go to "App setup"
2. Update the following:
   - App URL: Your production domain
   - Allowed redirection URLs: Your auth callback URL
   - Webhook endpoints: Configure webhook URLs
   - App proxy: Set up if needed

### 1.3 Get API Credentials
1. Copy your API key and secret
2. Update `shopify.app.toml` with your credentials
3. Set up environment variables

## Step 2: Hosting Setup

### 2.1 Choose Hosting Provider
Recommended options:
- **Heroku**: Easy deployment, good for beginners
- **Railway**: Modern platform, good performance
- **DigitalOcean App Platform**: Cost-effective
- **AWS/GCP/Azure**: Enterprise-grade solutions

### 2.2 Configure Domain
1. Point your domain to your hosting provider
2. Set up SSL certificate (Let's Encrypt recommended)
3. Configure DNS records
4. Test domain accessibility

### 2.3 Environment Variables
Set up the following environment variables:

```bash
SHOPIFY_API_KEY=your_api_key
SHOPIFY_API_SECRET=your_api_secret
SCOPES=write_products
HOST=your-domain.com
DATABASE_URL=your_database_url
SESSION_SECRET=your_session_secret
NODE_ENV=production
```

## Step 3: Database Setup

### 3.1 Choose Database
- **PostgreSQL**: Recommended for production
- **MySQL**: Alternative option
- **SQLite**: For development only

### 3.2 Configure Database
1. Create database instance
2. Set up connection string
3. Run migrations:
   ```bash
   npm run setup
   ```

## Step 4: Build and Deploy

### 4.1 Build Application
```bash
# Install dependencies
npm install

# Build for production
npm run build

# Test locally
npm run start
```

### 4.2 Deploy to Hosting
```bash
# Deploy using Shopify CLI
shopify app deploy

# Or deploy to your hosting provider
git push origin main
```

### 4.3 Verify Deployment
1. Check app is accessible at your domain
2. Test installation on a development store
3. Verify all features work correctly
4. Check error logs for any issues

## Step 5: App Store Preparation

### 5.1 Create App Store Listing
1. Go to your app in Partners Dashboard
2. Click "App Store listing"
3. Fill in all required information:
   - App description
   - Screenshots
   - App icon
   - Pricing information
   - Support contact

### 5.2 Prepare Assets
Create the following assets:

**App Icon (512x512px)**
- High-quality PNG
- Represents your app
- Follows Shopify design guidelines

**Screenshots (1280x800px)**
- Main interface
- Mobile view
- Different configurations
- Performance metrics

**App Preview Video (optional)**
- 30-60 seconds
- Shows key features
- Professional quality

### 5.3 Content Requirements
- **App Description**: Clear, compelling description
- **Features List**: Key features and benefits
- **Installation Instructions**: Step-by-step guide
- **Support Information**: Contact details and documentation
- **Privacy Policy**: Required for App Store
- **Terms of Service**: Required for App Store

## Step 6: Testing and Quality Assurance

### 6.1 Functional Testing
- [ ] Test all slider features
- [ ] Verify responsive design
- [ ] Check accessibility compliance
- [ ] Test on different browsers
- [ ] Verify mobile functionality

### 6.2 Performance Testing
- [ ] Check Core Web Vitals
- [ ] Test loading speeds
- [ ] Verify image optimization
- [ ] Check memory usage
- [ ] Test with slow connections

### 6.3 Security Testing
- [ ] Verify HTTPS implementation
- [ ] Check for security vulnerabilities
- [ ] Test input validation
- [ ] Verify data protection
- [ ] Check authentication

## Step 7: App Store Submission

### 7.1 Pre-submission Checklist
- [ ] All features working correctly
- [ ] Performance optimized
- [ ] Security reviewed
- [ ] Documentation complete
- [ ] Assets prepared
- [ ] Legal pages created
- [ ] Support system ready

### 7.2 Submit for Review
1. Complete App Store listing
2. Submit for review
3. Wait for Shopify's response (typically 2-3 weeks)
4. Address any feedback
5. Resubmit if needed

### 7.3 Post-approval
1. Monitor app performance
2. Respond to user feedback
3. Plan future updates
4. Track analytics
5. Maintain documentation

## Step 8: Monitoring and Maintenance

### 8.1 Set Up Monitoring
- **Error Tracking**: Sentry or similar
- **Performance Monitoring**: New Relic or similar
- **Analytics**: Google Analytics or similar
- **Uptime Monitoring**: Pingdom or similar

### 8.2 Regular Maintenance
- Monitor app performance
- Update dependencies regularly
- Fix bugs promptly
- Respond to user feedback
- Plan feature updates

### 8.3 Backup Strategy
- Regular database backups
- Code repository backups
- Configuration backups
- Test restore procedures

## Troubleshooting

### Common Issues

**App Not Loading**
- Check environment variables
- Verify domain configuration
- Check server logs
- Test API connectivity

**Database Connection Issues**
- Verify connection string
- Check database status
- Test network connectivity
- Review migration status

**Performance Issues**
- Check server resources
- Optimize images
- Review code performance
- Check CDN configuration

**App Store Rejection**
- Review feedback carefully
- Address all issues
- Test thoroughly
- Resubmit with improvements

## Support Resources

- [Shopify App Development Docs](https://shopify.dev/docs/apps)
- [Shopify Partners Community](https://community.shopify.com/c/shopify-partners)
- [Shopify CLI Documentation](https://shopify.dev/docs/apps/tools/cli)
- [App Store Guidelines](https://shopify.dev/docs/apps/store/requirements)

## Contact Support

If you encounter issues during deployment:

- **Email**: support@your-domain.com
- **Documentation**: [Your Documentation Site]
- **GitHub Issues**: [Your Repository Issues]
- **Discord**: [Your Community Server]

---

*This deployment guide will help you successfully deploy and publish your Modern Image Slider app to the Shopify App Store.*
