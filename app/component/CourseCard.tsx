type Props = {
  Name: string;
  Description: string;
  Department: string;
};

export default function CourseCard({ Name, Description, Department }: Props) {
  return (
    <div className="profile-card border rounded-xl p-4 shadow-md color-gray-800 bg-black ">
      <h2>{Name}</h2>
      <p>Description: {Description}</p>
      <p>Department: {Department}</p>
    </div>
  );
}
