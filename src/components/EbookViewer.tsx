interface EbookViewerProps {
  url: string;
  title: string;
}

const EbookViewer = ({ url, title }: EbookViewerProps) => {
  return (
    <div className="overflow-hidden rounded-lg border">
      <iframe
        src={url}
        title={title}
        className="h-[70vh] w-full"
        allowFullScreen
        seamless
      />
    </div>
  );
};

export default EbookViewer;
