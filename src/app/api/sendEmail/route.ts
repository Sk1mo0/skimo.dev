// import { NextResponse } from 'next/server';
// import { Resend } from 'resend';

// const resend = new Resend(process.env.RESEND_API_KEY);

// export async function POST(req: Request) {
//     const { name, email, subject, message } = await req.json();

//     if (!name || !email || !subject || !message) {
//         return NextResponse.json(
//             { error: 'All fields are required' },
//             { status: 400 },
//         );
//     }

//     try {
//         const response = await resend.emails.send({
//             from: 'noreply@yourdomain.com',
//             to: ['Sk1mo0@nightly.software'],
//             subject,
//             text: `From: ${name} <${email}>\n\n${message}`,
//         });

//         // Assuming the response object has a messageId property instead of id
//         return NextResponse.json({
//             message: 'Email sent successfully!',
//             messageId: response, // Adjust this based on the actual response
//         });
//     } catch (error) {
//         console.log(error);
//         return NextResponse.json(
//             { error: 'Failed to send email' },
//             { status: 500 },
//         );
//     }
// }
