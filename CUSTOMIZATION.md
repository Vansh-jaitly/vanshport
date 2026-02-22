# Customization Guide

## Update Contact Information

1. **Email**: Update the email link in `components/sections/Contact.tsx` (line ~30)
2. **LinkedIn**: Update the LinkedIn URL in `components/sections/Contact.tsx` (line ~40)
3. **GitHub**: Update the GitHub URL in `components/sections/Contact.tsx` (line ~50)

## Update Resume Link

Update the resume PDF path in `components/sections/Hero.tsx` (line ~40) - currently points to `/resume.pdf`

## Update Project Links

Update GitHub and demo links in `components/sections/Projects.tsx` - currently set to `#` placeholders

## Color Customization

The accent color (blue) can be changed in `tailwind.config.js`:
- Change `accent: '#3b82f6'` to your preferred color

## Add Resume PDF

Place your resume PDF file in the `public` folder and name it `resume.pdf`, or update the path in Hero.tsx
