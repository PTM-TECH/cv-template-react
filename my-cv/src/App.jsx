import React, { useRef } from "react";
import { Card, CardContent } from "@/components/ui/card";
import jsPDF from "jspdf";
import html2canvas from "html2canvas";

export default function CVDesign() {
  const cvRef = useRef();

  const downloadPDF = async () => {
    const input = cvRef.current;
    const canvas = await html2canvas(input, { scale: 2 });
    const imgData = canvas.toDataURL("image/png");

    const pdf = new jsPDF("p", "mm", "a4");
    const pdfWidth = pdf.internal.pageSize.getWidth();
    const pdfHeight = pdf.internal.pageSize.getHeight();

    // Image ratio
    const imgProps = pdf.getImageProperties(imgData);
    const imgWidth = pdfWidth;
    const imgHeight = (imgProps.height * pdfWidth) / imgProps.width;

    let heightLeft = imgHeight;
    let position = 0;

    // Add first page
    pdf.addImage(imgData, "PNG", 0, position, imgWidth, imgHeight);
    heightLeft -= pdfHeight;

    // Add extra pages if needed
    while (heightLeft > 0) {
      position = heightLeft - imgHeight;
      pdf.addPage();
      pdf.addImage(imgData, "PNG", 0, position, imgWidth, imgHeight);
      heightLeft -= pdfHeight;
    }

    pdf.save("CV_Brittany_Molina.pdf");
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-indigo-900 to-slate-800 flex flex-col items-center justify-center p-6">
      <button
        onClick={downloadPDF}
        className="mb-4 px-6 py-2 bg-indigo-700 text-white rounded hover:bg-indigo-600"
      >
        Download PDF
      </button>

      <div ref={cvRef} className="bg-white p-6 rounded shadow-xl w-full max-w-5xl">
        <Card className="w-full rounded-2xl bg-gray-100 shadow-lg">
          <CardContent className="p-0">
            <div className="grid grid-cols-3">
              {/* LEFT SIDEBAR */}
              <div className="col-span-1 bg-gray-200 p-8 border-r border-gray-400">
                <h1 className="text-2xl tracking-widest font-light text-gray-700">
                  BRITTANY MOLINA
                </h1>
                <p className="text-sm tracking-widest text-gray-500 mt-1">
                  SOFTWARE DEVELOPER
                </p>

                <div className="mt-10 space-y-8 text-gray-600 text-sm">
                  <Section title="CONTACTS">
                    <p>brittanymolina252@gmail.com</p>
                    <p>4840 W CALLE VICAM TUCSON</p>
                    <p>AZ 85757-9495</p>
                  </Section>

                  <Section title="ABOUT ME">
                    <p>
                      Motivated software developer with strong enthusiasm for
                      coding and problem solving.
                    </p>
                  </Section>

                  <Section title="EDUCATION">
                    <p className="font-semibold">
                      Bachelor of Applied Science in Applied Computing
                    </p>
                    <p>University of Arizona</p>
                    <p>2011</p>
                    <p className="mt-2 font-semibold">Haiki High School</p>
                    <p>2007</p>
                  </Section>

                  <Section title="SKILLS">
                    <Skill label="Coding Languages" />
                    <Skill label="Database Knowledge" />
                    <Skill label="Data Structures" />
                    <Skill label="Testing Procedures" />
                    <Skill label="Operating Systems" />
                    <Skill label="Software Frameworks" />
                  </Section>

                  <Section title="PERSONAL DETAILS">
                    <p>Date of Birth: 02/17/1990</p>
                    <p>Nationality: American</p>
                    <p>Marital Status: Married</p>
                  </Section>
                </div>
              </div>

              {/* RIGHT MAIN SECTION */}
              <div className="col-span-2 p-10">
                <div className="mt-6 border-t border-gray-400 pt-6">
                  <h2 className="text-lg tracking-widest text-gray-700 mb-6">
                    WORK EXPERIENCE
                  </h2>

                  <div className="space-y-6 text-sm text-gray-600">
                    <div>
                      <p className="font-semibold">
                        Software Developer, Group One Trading Chicago
                      </p>
                      <p className="text-xs text-gray-500">
                        Sept 2014 - Jan 2021
                      </p>
                      <p className="mt-2">
                        Developed and maintained high-performance trading systems.
                      </p>
                      <ul className="list-disc ml-5 mt-2 space-y-1">
                        <li>
                          Optimized backend services for trading applications.
                        </li>
                        <li>
                          Implemented pricing and risk management tools.
                        </li>
                        <li>Reduced system latency through code optimization.</li>
                        <li>Built monitoring dashboards for visibility.</li>
                      </ul>
                    </div>

                    <div>
                      <p className="font-semibold">
                        Full Stack Developer - Vertiv Tucson
                      </p>
                      <p className="text-xs text-gray-500">July 2021 - Present</p>
                      <p className="mt-2">
                        Designing and delivering scalable full-stack web applications.
                      </p>
                      <ul className="list-disc ml-5 mt-2 space-y-1">
                        <li>Develop responsive web applications.</li>
                        <li>Manage relational databases and API integrations.</li>
                        <li>Test and debug for reliability and security.</li>
                        <li>Collaborate with product/design teams for features.</li>
                        <li>Maintain authentication and security monitoring.</li>
                      </ul>
                    </div>
                  </div>
                </div>

                <div className="mt-10 border-t border-gray-400 pt-6">
                  <h2 className="text-lg tracking-widest text-gray-700 mb-4">
                    LANGUAGES
                  </h2>
                  <div className="w-1/2">
                    <p className="text-sm text-gray-600">English</p>
                    <div className="h-1 bg-gray-300 mt-1">
                      <div className="h-1 bg-gray-700 w-3/4"></div>
                    </div>
                  </div>
                </div>

                <div className="mt-10 border-t border-gray-400 pt-6">
                  <h2 className="text-lg tracking-widest text-gray-700 mb-4">
                    DRIVING LICENSE
                  </h2>
                  <p className="text-sm text-gray-600">
                    Driving license category: FULL
                  </p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

function Section({ title, children }) {
  return (
    <div>
      <h3 className="text-xs tracking-widest text-gray-500 mb-3 border-b border-gray-400 pb-2">
        {title}
      </h3>
      <div className="space-y-2">{children}</div>
    </div>
  );
}

function Skill({ label }) {
  return (
    <div>
      <p className="text-xs">{label}</p>
      <div className="h-1 bg-gray-300 mt-1">
        <div className="h-1 bg-gray-700 w-2/3"></div>
      </div>
    </div>
  );
}