export const profile = { email: 'adityathakare571@gmail.com', linkedin: 'https://www.linkedin.com/in/aditya-thakare-7ba561281/', github: 'https://github.com/AdityaThakare04' }
export const roles = ['React.js Developer', 'Frontend Developer', 'MERN Stack Developer', 'Data Analyst', 'Python Developer', 'Power BI Developer', ]
export const skills = {
    Frontend: { HTML5: 90, CSS3: 85, JavaScript: 80, 'React.js': 80, 'Tailwind CSS': 80, Bootstrap: 75 },
    Backend: { 'Node.js': 70, 'Express.js': 70, Python: 80,  },
    Database: { MongoDB: 80, MySQL: 75, SQL: 80 },
    'Data analytics': { 'Advanced Excel': 85, 'Power BI': 85, NumPy: 75, Pandas: 80, Matplotlib: 75, Seaborn: 70 },
    Tools: { Git: 80, GitHub: 80, 'VS Code': 90 }
}
const p = (name, stack, desc, tags) => ({ name, stack, desc, tags, live: '#', repo: '#', image: '' })
export const projects = [
    p('Quiz Application', 'MERN stack', 'Take timed quizzes and see your score instantly.', ['MongoDB', 'Express', 'React', 'Node']),
    p('E-commerce Website', 'MERN stack', 'Browse products, manage a cart and place orders.', ['MongoDB', 'Express', 'React', 'Node']),
    p('Grocery Delivery Website', 'React.js', 'Shop groceries by category with a quick cart.', ['React', 'CSS']),
    p('Gram Panchayat Management System', 'Python', 'Manage village records and services in one place.', ['Python']),
    p('Personal Portfolio', 'HTML, CSS, JavaScript', 'A responsive site presenting my work and skills.', ['HTML', 'CSS', 'JavaScript'])]
export const timeline = [
    ['Education', 'BCA', 'Sandip University, 2026'],
    ['Education', 'MCA', 'SPS MBA Institute, currently pursuing'],
    ['Certification', 'Developing Front-End Apps with React', 'Coursera(IBM), 15-12-2025'],
    ['Certification', 'Introduction to Software Engineering', 'Coursera(IBM), 23-7-2025'],
    ['Certification', 'Front-End Web Development', 'Reliance Foundation, 14-8-2025'],
    ['Certification', 'Introduction to Generative AI', 'Coursera(Google Cloud), 6-10-2025'],
     ['Certification', 'Data Analysis in Power Bi', 'Udemy, 17-1-2026'],
    // ['Learning journey', 'Web development to data analytics', 'HTML and JavaScript, then MERN, Python and Power BI.'],
    ['Experience', 'MERN Stack Developer Intern', 'Codec Technologies Pvt. Ltd., (Sep 2025),  Worked with MongoDB, Express.js, React and Node.js.']]
export const services = [
    ['Frontend development', 'Fast, accessible interfaces in React.'],
    ['Full stack web development', 'MERN applications from database to UI.'],
    ['Responsive website design', 'Layouts that work on phone, tablet and desktop.'],
    ['Data analysis', 'Cleaning and exploring data with Pandas, SQL and Excel.'],
    ['Dashboard development', 'Power BI dashboards that answer business questions.']]
