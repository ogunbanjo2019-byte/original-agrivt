# Agrivita Farms Website - Setup Guide

## 🎯 Quick Setup (5 Minutes)

### Step 1: Extract Files
- Unzip the `agrivita-website-package.zip` file
- You'll see folders: `css`, `js`, `images` and files: `index.html`, `README.md`, `SETUP_GUIDE.md`

### Step 2: Add Images
1. Open the `images/` folder
2. Add your images with these names:
   - `hero-banner.jpg` - Main background (1920x1080px recommended)
   - `seedlings.jpg` - Seedlings product (800x600px)
   - `livestock.jpg` - Livestock product (800x600px)
   - `vegetables.jpg` - Vegetables product (800x600px)
   - `farm-landscape.jpg` - About section (600x400px)
   - `gallery-1.jpg` through `gallery-6.jpg` - Gallery images (800x600px each)

### Step 3: Test Locally
1. Double-click `index.html` to open in your browser
2. Test all links and buttons
3. Check on mobile by resizing browser window

### Step 4: Customize Content
1. Right-click `index.html` → Open with → Text Editor
2. Find and replace:
   - `+2349163102258` → Your WhatsApp number
   - `info@agrivitafarms.com` → Your email
   - `Ibadan, Oyo State, Nigeria` → Your location
3. Save the file

### Step 5: Deploy
Choose one of these free options:

**Option A: Netlify (Easiest)**
1. Go to netlify.com
2. Sign up with GitHub/Google
3. Drag and drop your entire folder
4. Done! Your site is live

**Option B: GitHub Pages**
1. Create account at github.com
2. Create new repository
3. Upload all files
4. Go to Settings → Pages → Select main branch
5. Your site is live at username.github.io/repo-name

**Option C: Vercel**
1. Go to vercel.com
2. Sign up with GitHub
3. Import your project
4. Deploy automatically

---

## 📝 Customization Checklist

### Essential Changes
- [ ] Add your company images to `images/` folder
- [ ] Update WhatsApp number in `index.html`
- [ ] Update email address
- [ ] Update location/address
- [ ] Update company description in About section

### Optional Enhancements
- [ ] Change colors in `css/styles.css`
- [ ] Update product descriptions
- [ ] Add more timeline events
- [ ] Modify service offerings
- [ ] Update footer information

### Before Publishing
- [ ] Test all links work
- [ ] Test contact form (should open WhatsApp)
- [ ] Test on mobile device
- [ ] Check all images load correctly
- [ ] Verify phone number is clickable
- [ ] Test email link works

---

## 🎨 Color Customization

To change colors, edit `css/styles.css`:

**Primary Green (Header, Hero)**
```css
background: linear-gradient(135deg, #1a472a 0%, #2d5a3d 100%);
```
Change `#1a472a` and `#2d5a3d` to your colors

**Accent Red (Buttons, Highlights)**
```css
background: #ff3e3e;
```
Change `#ff3e3e` to your color

**Yellow Highlight**
```css
color: #ffed4e;
```
Change `#ffed4e` to your color

---

## 📱 Testing Checklist

### Desktop Testing
- [ ] Open in Chrome
- [ ] Open in Firefox
- [ ] Open in Safari (if Mac)
- [ ] Open in Edge
- [ ] Check all animations work
- [ ] Hover effects work on buttons

### Mobile Testing
- [ ] Open on iPhone
- [ ] Open on Android
- [ ] Test hamburger menu opens/closes
- [ ] Test all links are clickable
- [ ] Images display correctly
- [ ] Text is readable
- [ ] Forms are easy to fill

### Functionality Testing
- [ ] Navigation links scroll to sections
- [ ] Contact form opens WhatsApp
- [ ] Phone number is clickable
- [ ] Email link works
- [ ] WhatsApp link works
- [ ] All external links open in new tab

---

## 🚀 Deployment Steps

### Netlify Deployment
1. Visit [netlify.com](https://netlify.com)
2. Click "Sign up"
3. Choose GitHub/Google/Email
4. Click "New site from Git" or drag folder
5. Select your repository
6. Click "Deploy"
7. Your site is live! (URL will be shown)

### GitHub Pages Deployment
1. Create GitHub account at [github.com](https://github.com)
2. Create new repository (name it `agrivita-website`)
3. Click "Upload files"
4. Drag and drop your folder contents
5. Click "Commit changes"
6. Go to Settings → Pages
7. Select "main" branch
8. Your site is live at `yourusername.github.io/agrivita-website`

### Custom Domain
1. Buy domain from GoDaddy, Namecheap, or similar
2. Update DNS settings to point to your hosting
3. Update site settings to use custom domain
4. Your site is now at your custom domain!

---

## 🔧 Common Issues & Solutions

### Images Not Showing
- **Problem**: Images appear as broken icons
- **Solution**: 
  1. Check image file names match exactly (case-sensitive)
  2. Ensure images are in `images/` folder
  3. Check image format is JPG, PNG, or WebP

### WhatsApp Not Opening
- **Problem**: Contact form button doesn't open WhatsApp
- **Solution**:
  1. Check phone number is correct (no +, no spaces)
  2. Verify you're using valid format: `2349163102258`
  3. Test on mobile device (desktop may not have WhatsApp)

### Styling Looks Wrong
- **Problem**: Colors or layout looks different
- **Solution**:
  1. Hard refresh browser (Ctrl+Shift+R or Cmd+Shift+R)
  2. Clear browser cache
  3. Try different browser
  4. Check CSS file is in `css/` folder

### Site Not Loading
- **Problem**: Blank page or errors
- **Solution**:
  1. Check all files are in correct folders
  2. Verify `index.html` is in root folder
  3. Check file names are correct (case-sensitive)
  4. Open browser console (F12) to see errors

---

## 📊 File Size Guide

For optimal performance, keep image sizes reasonable:

| Image | Recommended Size | Max Size |
|-------|------------------|----------|
| Hero Banner | 1920x1080 | 2MB |
| Product Images | 800x600 | 500KB |
| Gallery Images | 800x600 | 500KB |
| About Image | 600x400 | 300KB |

**Tip**: Use online tools like [TinyPNG](https://tinypng.com) to compress images

---

## 🔐 Security Tips

1. **Keep Backups**: Save a copy of your website files
2. **Update Regularly**: Keep your website content fresh
3. **Monitor Traffic**: Use Google Analytics to track visitors
4. **Secure Contact**: Verify WhatsApp number is correct
5. **SSL Certificate**: Most hosting providers include free SSL

---

## 📈 SEO Optimization

To improve search engine visibility:

1. **Add Meta Description** in `index.html`:
```html
<meta name="description" content="Premium seedlings and livestock from Agrivita Farms">
```

2. **Add Keywords** in title:
```html
<title>Agrivita Farms - Premium Seedlings & Livestock in Nigeria</title>
```

3. **Use Descriptive Alt Text** for images:
```html
<img src="images/seedlings.jpg" alt="High-quality pawpaw and cashew seedlings">
```

4. **Submit to Google Search Console**:
   - Go to [search.google.com/search-console](https://search.google.com/search-console)
   - Add your website
   - Submit sitemap

---

## 💡 Pro Tips

1. **Update Regularly**: Add new products, testimonials, or news
2. **Use Analytics**: Track visitor behavior with Google Analytics
3. **Mobile First**: Always test on mobile before publishing
4. **Fast Loading**: Optimize images for faster load times
5. **Call to Action**: Make WhatsApp button prominent
6. **Social Links**: Add Facebook, Instagram links in footer
7. **Email Signup**: Consider adding newsletter signup
8. **Testimonials**: Add farmer success stories

---

## 📞 Need Help?

1. **Check README.md** - Detailed documentation
2. **Review SETUP_GUIDE.md** - This file
3. **Check File Structure** - Ensure all files are in correct folders
4. **Browser Console** - Press F12 to see any errors
5. **Test Locally First** - Always test before publishing

---

## ✅ Final Checklist Before Launch

- [ ] All images added and displaying correctly
- [ ] Contact information updated
- [ ] WhatsApp number verified
- [ ] Website tested on mobile
- [ ] All links working
- [ ] No broken images
- [ ] Animations working smoothly
- [ ] Form submits to WhatsApp correctly
- [ ] Domain purchased (if using custom domain)
- [ ] Site deployed to hosting provider
- [ ] Site is live and accessible
- [ ] Shared with team/client

---

**Your website is ready to impress clients and get more business! 🎉**

Good luck with Agrivita Farms!
