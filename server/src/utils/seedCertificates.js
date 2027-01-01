const dotenv = require('dotenv');
const connectDB = require('../config/db');
const Certificate = require('../models/Certificate');

dotenv.config();

const seedCertificates = async () => {
  try {
    await connectDB();

    const sampleCertificates = [
      {
        certificateNumber: 'ITA/25/23-24/039',
        studentName: 'AYUSH SHARMA',
        courseName: 'Instrumentation Technician Foundations',
        issueDate: new Date('2024-08-15'),
      },
      {
        certificateNumber: 'ITA/21/21-21/025',
        studentName: 'SALIK SALAM KHAN',
        courseName: 'Advanced Process Control',
        issueDate: new Date('2021-11-10'),
      },
      {
        certificateNumber: 'ITA/25/20-22/037',
        studentName: 'SHAYAQUE KARIM',
        courseName: 'Instrumentation Technician Foundations',
        issueDate: new Date('2022-02-05'),
      },
      {
        certificateNumber: 'ITA/21/23-23/023',
        studentName: 'TAUFEEQ AADIL',
        courseName: 'QA/QC Inspector- Instrumentation',
        issueDate: new Date('2023-04-10'),
      },
      {
        certificateNumber: 'ITA/25/20-22/034',
        studentName: 'TAUFEEQ AADIL',
        courseName: 'Diploma in Industrial Instrumentation',
        issueDate: new Date('2022-09-01'),
      },
      {
        certificateNumber: 'ITA/22/20-22/030',
        studentName: 'MD NIGAR',
        courseName: 'Diploma in Industrial Instrumentation',
        issueDate: new Date('2022-09-15'),
      },
      {
        certificateNumber: 'ITA/20/22-24/028',
        studentName: 'MD SHAHBAJ',
        courseName: 'Diploma in Industrial Instrumentation',
        issueDate: new Date('2024-10-08'),
      },
      {
        certificateNumber: 'ITA/25/21-22/40',
        studentName: 'MD DANISH IQBAL',
        courseName: 'Diploma in Industrial Instrumentation',
        issueDate: new Date('2022-09-01'),
      },
      {
        certificateNumber: 'ITA/25/20-22/038',
        studentName: 'ZEESHAN HUSSAIN',
        courseName: 'Diploma in Industrial Instrumentation',
        issueDate: new Date('2022-09-01'),
      },
      {
        certificateNumber: 'ITA/25/20-22/036',
        studentName: 'MD SAJID ALAM',
        courseName: 'Diploma in Industrial Instrumentation',
        issueDate: new Date('2022-09-01'),
      },
      {
        certificateNumber: 'ITA/23/22-24/031',
        studentName: 'FIROZ ALAM',
        courseName: 'Diploma in Industrial Instrumentation',
        issueDate: new Date('2024-09-15'),
      },
      {
        certificateNumber: 'ITA/24/22-24/032',
        studentName: 'MD. IRFAN PERWEJ',
        courseName: 'Diploma in Industrial Instrumentation',
        issueDate: new Date('2024-09-15'),
      },
      {
        certificateNumber: 'ITA/25/22-24/033',
        studentName: 'SOHAIL IMAM',
        courseName: 'Diploma in Industrial Instrumentation',
        issueDate: new Date('2024-09-15'),
      },
      {
        certificateNumber: 'ITA/21/21-21/026',
        studentName: 'SHAYAQUE KARIM',
        courseName: 'QA/QC Inspector- Instrumentation',
        issueDate: new Date('2023-04-10'),
      },
      {
        certificateNumber: 'ITA/25/20-22/035',
        studentName: 'MOHAMMED MINHAZ ALI',
        courseName: 'Diploma in Industrial Instrumentation',
        issueDate: new Date('2022-09-01'),
      },
      {
        certificateNumber: 'ITA/21/20-21/029',
        studentName: 'MOHAMMAD KAMAL AKHTAR',
        courseName: 'Diploma in Industrial Instrumentation',
        issueDate: new Date('2021-11-14'),
      },
      {
        certificateNumber: 'ITA/25/21-22/42',
        studentName: 'KRISHNA KUMAR',
        courseName: 'Diploma in Industrial Instrumentation',
        issueDate: new Date('2022-08-30'),
      },
      {
        certificateNumber: 'ITA/25/23-24/41',
        studentName: 'IRFAN MALLICK',
        courseName: 'Diploma in Industrial Instrumentation',
        issueDate: new Date('2024-08-30'),
      },

      {
        certificateNumber: 'ITA/25/22-23/43',
        studentName: 'MD EHASHAM',
        courseName: 'Diploma in Industrial Instrumentation',
        issueDate: new Date('2023-08-30'),
      },

      {
        certificateNumber: 'ITA/25/20-21/44',
        studentName: 'WARIS ASHARAFI',
        courseName: 'Diploma in Industrial Instrumentation',
        issueDate: new Date('2021-08-30'),
      },

      {
        certificateNumber: 'ITA/26/20-21/45',
        studentName: 'MD ABDULLAH ANSARI',
        courseName: 'Diploma in Industrial Instrumentation',
        issueDate: new Date('2021-08-20'),
      },

      {
        certificateNumber: 'ITA/26/20-21/46',
        studentName: 'FAISAL IMAM',
        courseName: 'Diploma in Industrial Instrumentation',
        issueDate: new Date('2021-08-20'),
      },

      {
        certificateNumber: 'ITA/26/21-22/47',
        studentName: 'PANKESH KUMAR',
        courseName: 'Diploma in Industrial Instrumentation',
        issueDate: new Date('2022-08-20'),
      },

      {
        certificateNumber: 'ITA/26/22-23/100',
        studentName: 'SONU KUMAR',
        courseName: 'Diploma in Industrial Instrumentation',
        issueDate: new Date('2023-08-20'),
      },

      {
        certificateNumber: 'ITA/26/22-23/101',
        studentName: 'MANISH KUMAR MAHTO',
        courseName: 'Diploma in Industrial Instrumentation',
        issueDate: new Date('2023-08-20'),
      },

      {
        certificateNumber: 'ITA/26/22-23/150',
        studentName: 'RUPESH KUMAR',
        courseName: 'Diploma in Industrial Instrumentation',
        issueDate: new Date('2024-08-20'),
      },
      
      {
        certificateNumber: 'ITA/26/23-24/151',
        studentName: 'JITENDRA KUMAR',
        courseName: 'Diploma in Industrial Instrumentation',
        issueDate: new Date('2024-08-20'),
      },

      {
        certificateNumber: 'ITA/26/23-24/152',
        studentName: 'RANJAN KUMAR',
        courseName: 'Diploma in Industrial Instrumentation',
        issueDate: new Date('2024-08-20'),
      },

      {
        certificateNumber: 'ITA/26/23-24/153',
        studentName: 'SURAJ KUMAR',
        courseName: 'Diploma in Industrial Instrumentation',
        issueDate: new Date('2024-08-20'),
      },

      {
        certificateNumber: 'ITA/26/23-24/154',
        studentName: 'RAMUDESHY KUMAR MAHTO',
        courseName: 'Diploma in Industrial Instrumentation',
        issueDate: new Date('2024-08-20'),
      },

      {
        certificateNumber: 'ITA/26/21-22/48',
        studentName: 'SANJEEV KUMAR ROY',
        courseName: 'Diploma in Industrial Instrumentation',
        issueDate: new Date('2022-08-20'),
      },

      {
        certificateNumber: 'ITA/26/21-22/49',
        studentName: 'MD. SADAKAT',
        courseName: 'Diploma in Industrial Instrumentation',
        issueDate: new Date('2022-08-20'),
      },

      {
        certificateNumber: 'ITA/26/24-25/50',
        studentName: 'MD. ISRAR ALAM',
        courseName: 'Diploma in Industrial Instrumentation',
        issueDate: new Date('2025-08-20'),
      },

      {
        certificateNumber: 'ITA/2/22-24/32',
        studentName: 'MD. SHAHNAWAZ ALAM',
        courseName: 'Diploma in Industrial Instrumentation',
        issueDate: new Date('2024-09-15'),
      },

      {
        certificateNumber: 'ITA/26/24-25/51',
        studentName: 'WAHID ABBAS KHAN',
        courseName: 'Diploma in Industrial Instrumentation',
        issueDate: new Date('2025-12-30'),
      },

      {
        certificateNumber: 'ITA/26/21-22/A001',
        studentName: 'MD DANISH KHAN',
        courseName: 'Diploma in Industrial Instrumentation',
        issueDate: new Date('2022-06-30'),
      },

      {
        certificateNumber: 'ITA/26/25-26/53',
        studentName: 'MOHAMMAD SALIEM NOMANI ',
        courseName: 'Diploma in Industrial Instrumentation',
        issueDate: new Date('2026-06-30'),
      },

      {
        certificateNumber: 'ITA/21/24-25/D001',
        studentName: 'MOZAMMIL AFZAL',
        courseName: 'Diploma in Industrial Instrumentation',
        issueDate: new Date('2025-09-01'),
      },

      {
        certificateNumber: 'ITA/21/25-26/E001',
        studentName: 'SALMAN ALAM',
        courseName: 'Diploma in Industrial Instrumentation',
        issueDate: new Date('2026-09-01'),
      },

      {
        certificateNumber: 'ITA/25/22-23/43',
        studentName: 'MD EHASHAM ',
        courseName: 'Diploma in Industrial Instrumentation',
        issueDate: new Date('2023-09-01'),
      },

      {
        certificateNumber: 'ITA/21/21-22/A002',
        studentName: 'MD SHAHBAZUL HAQUE',
        courseName: 'Diploma in Industrial Instrumentation',
        issueDate: new Date('2022-09-01'),
      },
      {
        certificateNumber: 'ITA/21/21-22/A003',
        studentName: 'VIVEK KUMAR',
        courseName: 'Diploma in Industrial Instrumentation',
        issueDate: new Date('2022-09-01'),
      },
      {
        certificateNumber: 'ITA/21/22-23/B001',
        studentName: 'DINANATH KUMAR',
        courseName: 'Diploma in Industrial Instrumentation',
        issueDate: new Date('2023-09-01'),
      },
      {
        certificateNumber: 'ITA/21/24-25/D002',
        studentName: 'AVINASH KUMAR',
        courseName: 'Diploma in Industrial Instrumentation',
        issueDate: new Date('2025-09-01'),
      },
      {

        certificateNumber: 'ITA/21/22-22/B027',
        studentName: 'MD SHAHBAZUL HAQUE',
        courseName: 'QA/QC Inspector- Instrumentation',
        issueDate: new Date('2022-12-30'),
      }

    ];

    await Certificate.bulkWrite(
      sampleCertificates.map((certificate) => ({
        updateOne: {
          filter: { certificateNumber: certificate.certificateNumber },
          update: { $set: certificate },
          upsert: true,
        },
      }))
    );

    await Certificate.deleteOne({
      certificateNumber: 'ITA/26/25-26/52',
    });

    console.log('Sample certificates seeded.');
    process.exit(0);
  } catch (error) {
    console.error('Failed to seed certificates:', error.message);
    process.exit(1);
  }
};

seedCertificates();
