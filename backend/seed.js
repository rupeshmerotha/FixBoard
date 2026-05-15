require('dotenv').config();
const mongoose = require('mongoose');
const JobRequest = require('./src/models/JobRequest');

const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('MongoDB Connected for Seeding');
  } catch (error) {
    console.error(`Error: ${error.message}`);
    process.exit(1);
  }
};

const sampleJobs = [
  {
    title: 'Leaking tap in the kitchen',
    description: 'The hot water tap in the kitchen is constantly dripping. Needs fixing as soon as possible.',
    category: 'Plumbing',
    location: 'West End, Glasgow',
    contactName: 'James Macleod',
    contactEmail: 'james.m@example.com',
    status: 'Open',
  },
  {
    title: 'Rewire living room lights',
    description: 'Looking to install 4 new spotlights in the living room ceiling. Old pendant light needs removing.',
    category: 'Electrical',
    location: 'Shawlands, Glasgow',
    contactName: 'Fiona Stewart',
    contactEmail: 'fiona.stewart@example.co.uk',
    status: 'In Progress',
  },
  {
    title: 'Paint exterior window frames',
    description: '3 wooden window frames on the ground floor need sanding down and repainting in white.',
    category: 'Painting',
    location: 'Partick, Glasgow',
    contactName: 'Liam O\'Connor',
    contactEmail: 'liam.oc@example.com',
    status: 'Open',
  },
  {
    title: 'Custom alcove shelving',
    description: 'Need built-in wooden shelves in two alcoves beside the fireplace in the lounge.',
    category: 'Joinery',
    location: 'Govan, Glasgow',
    contactName: 'Claire Robertson',
    contactEmail: 'claire.rob@example.com',
    status: 'Closed',
  },
  {
    title: 'Radiator not heating up',
    description: 'The radiator in the master bedroom is completely cold at the bottom. Tried bleeding it but didn\'t help.',
    category: 'Plumbing',
    location: 'Dennistoun, Glasgow',
    contactName: 'David Wallace',
    contactEmail: 'd.wallace@example.com',
    status: 'Open',
  },
  {
    title: 'Faulty socket in hallway',
    description: 'Double socket in the hallway is sparking when plugs are inserted. Turned off at the mains for now.',
    category: 'Electrical',
    location: 'Merchant City, Glasgow',
    contactName: 'Sarah Jenkins',
    contactEmail: 'sarah.j@example.com',
    status: 'Open',
  },
  {
    title: 'Deep clean required after tenancy',
    description: 'Full house deep clean needed including oven and carpets. 2 bedroom flat.',
    category: 'Cleaning',
    location: 'Hillhead, Glasgow',
    contactName: 'Mark Renton',
    contactEmail: 'm.renton@example.com',
    status: 'Open',
  },
  {
    title: 'AC unit not blowing cold air',
    description: 'The air conditioning unit in the main office is only blowing warm air. Needs regassing or repair.',
    category: 'HVAC',
    location: 'City Centre, Glasgow',
    contactName: 'Emma Stone',
    contactEmail: 'emma@office.com',
    status: 'In Progress',
  },
  {
    title: 'Overgrown garden clearance',
    description: 'Back garden has become severely overgrown with brambles and weeds. Needs complete clearance.',
    category: 'Landscaping',
    location: 'Bearsden, Glasgow',
    contactName: 'Gordon Brown',
    contactEmail: 'g.brown@example.com',
    status: 'Open',
  },
  {
    title: 'Fix broken front door lock',
    description: 'The mortice lock on the front door is jammed and key will not turn. Need emergency repair.',
    category: 'Security',
    location: 'Gorbals, Glasgow',
    contactName: 'Angela White',
    contactEmail: 'angela.w@example.com',
    status: 'Closed',
  },
  {
    title: 'Wasp nest in attic',
    description: 'Discovered a large active wasp nest in the attic space near the hatch.',
    category: 'Pest Control',
    location: 'Pollokshields, Glasgow',
    contactName: 'Tom Hardy',
    contactEmail: 'tom.h@example.com',
    status: 'Open',
  },
  {
    title: 'Missing roof tiles',
    description: 'Several slate tiles have blown off the roof during the recent storm, causing a minor leak in the loft.',
    category: 'Roofing',
    location: 'Kelvinside, Glasgow',
    contactName: 'Victoria Beckham',
    contactEmail: 'vicky.b@example.com',
    status: 'Open',
  }
];

const importData = async () => {
  try {
    await connectDB();
    await JobRequest.deleteMany(); // Clear existing data
    await JobRequest.insertMany(sampleJobs);
    console.log('Data Imported successfully');
    process.exit();
  } catch (error) {
    console.error(`Error importing data: ${error.message}`);
    process.exit(1);
  }
};

importData();
