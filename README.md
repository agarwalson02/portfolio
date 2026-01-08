# Portfolio Website

A modern, responsive React portfolio website with smooth animations and beautiful design.

## Features

- **Hero Section**: Eye-catching intro section with gradient background (customizable with your own image)
- **Timeline Section**: Vertical timeline showcasing your journey from school to present
- **Projects Carousel**: Interactive carousel displaying projects across different domains (Full-Stack, Python, AI, ML)
- **Hobbies Section**: Grid layout showcasing your interests with beautiful gradients
- **Contact Section**: Functional contact form with social media links

## Tech Stack

- **React** - Frontend framework
- **Framer Motion** - Animation library
- **React Icons** - Icon library
- **CSS3** - Styling with modern features

## Installation

1. Extract the zip file
2. Navigate to the project directory:
   ```bash
   cd portfolio-website
   ```

3. Install dependencies:
   ```bash
   npm install
   ```

4. Start the development server:
   ```bash
   npm start
   ```

5. Open [http://localhost:3000](http://localhost:3000) in your browser

## Customization Guide

### 1. Hero Section Background Image
Edit `src/components/Hero.css` (line 6):
```css
background-image: url('path-to-your-image.jpg');
```

### 2. Personal Information
- Update contact details in `src/components/Contact.js`
- Replace email and phone number with your actual information
- Update social media links

### 3. Timeline Data
Edit `src/components/Timeline.js` to modify the `timelineData` array with your actual journey

### 4. Projects
Edit `src/components/Projects.js` to customize the `projects` array:
- Add your project titles, descriptions, and technologies
- Each project can have a different gradient background
- You can add background images by modifying the gradient property

### 5. Hobbies
Edit `src/components/Hobbies.js` to customize the `hobbies` array with your interests

### 6. Colors and Styling
- Main color scheme can be adjusted in individual CSS files
- Primary color: `#4a90e2` (blue)
- Secondary color: `#764ba2` (purple)

## Project Structure

```
portfolio-website/
├── public/
│   └── index.html
├── src/
│   ├── components/
│   │   ├── Hero.js & Hero.css
│   │   ├── Timeline.js & Timeline.css
│   │   ├── Projects.js & Projects.css
│   │   ├── Hobbies.js & Hobbies.css
│   │   └── Contact.js & Contact.css
│   ├── App.js
│   ├── App.css
│   └── index.js
├── package.json
└── README.md
```

## Adding Background Images

To add your own images:

1. Create an `images` folder in `src/`
2. Add your images to this folder
3. Import them in your components:
   ```javascript
   import heroImage from '../images/hero-background.jpg';
   ```
4. Use them in CSS or inline styles

## Building for Production

```bash
npm run build
```

This creates an optimized production build in the `build` folder.

## Deployment

You can deploy this website to:
- **Netlify**: Drag and drop the build folder
- **Vercel**: Connect your GitHub repo
- **GitHub Pages**: Use `npm run build` and deploy the build folder

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## License

This project is open source and available for personal and commercial use.

## Contact

For any questions or suggestions, feel free to reach out!

---

**Note**: Remember to replace placeholder content (email, phone, social links) with your actual information before deploying.
