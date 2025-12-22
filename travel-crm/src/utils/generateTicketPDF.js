import jsPDF from "jspdf";
import QRCode from "qrcode";

export const generateTicketPDF = async (booking) => {
  const doc = new jsPDF();

  /* HEADER */
  doc.setFillColor(37, 99, 235);
  doc.rect(0, 0, 210, 30, "F");

  doc.setTextColor(255);
  doc.setFontSize(18);
  doc.text("TRAVEL TICKET CONFIRMATION", 105, 20, { align: "center" });

  doc.setTextColor(0);
  doc.setFontSize(12);

  let y = 45;

  doc.text(`Booking ID: ${booking.id}`, 15, y); y += 8;
  doc.text(`PNR Number: ${booking.pnrNumber}`, 15, y); y += 8;
  doc.text(`Seat Number: ${booking.seatNumber}`, 15, y); y += 8;
  doc.text(`Passenger: ${booking.name}`, 15, y); y += 8;
  doc.text(`Phone: ${booking.customerPhone}`, 15, y); y += 10;

  doc.line(15, y, 195, y); y += 8;

  doc.text(`Boarding From: ${booking.boardingFrom}`, 15, y); y += 8;
  doc.text(`Destination: ${booking.destination}`, 15, y); y += 8;
  doc.text(`Pickup Time: ${booking.pickupTime}`, 15, y); y += 8;
  doc.text(`Travel Date: ${booking.startDate}`, 15, y); y += 10;

  doc.line(15, y, 195, y); y += 8;

  doc.text(`Transport: ${booking.transport}`, 15, y); y += 8;
  doc.text(`Class: ${booking.transportClass}`, 15, y); y += 8;
  doc.text(`Provider: ${booking.transportProvider}`, 15, y); y += 10;

  doc.text(`Total Paid: ₹${booking.totalAmount}`, 15, y); y += 10;

  /* QR DATA */
  const qrData = `
PNR: ${booking.pnrNumber}
Seat: ${booking.seatNumber}
Name: ${booking.name}
From: ${booking.boardingFrom}
To: ${booking.destination}
Date: ${booking.startDate}
`;

  const qrImage = await QRCode.toDataURL(qrData);

  doc.addImage(qrImage, "PNG", 145, 60, 40, 40);

  doc.setFontSize(10);
  doc.text("Scan at boarding gate", 155, 105);

  doc.save(`${booking.pnrNumber}_Ticket.pdf`);
};
