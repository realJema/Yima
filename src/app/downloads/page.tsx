export default function DownloadsPage() {
  return (
    <div className="container mx-auto px-4 py-8">
      <div className="text-center">
        <h1 className="text-3xl font-bold mb-4">My Downloads</h1>
        <p className="text-muted-foreground mb-8">
          Access your downloaded exams and corrections
        </p>
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-8">
          <div className="text-6xl mb-4">📁</div>
          <h3 className="text-lg font-semibold mb-2">No Downloads Yet</h3>
          <p className="text-gray-600">
            Start browsing exams and download them to see them here.
          </p>
        </div>
      </div>
    </div>
  );
}