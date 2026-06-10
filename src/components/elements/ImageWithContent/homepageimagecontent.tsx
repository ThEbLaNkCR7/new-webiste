const HomePageImageContent = ({
    imageUrl,
    title,
    content,
  }: {
    imageUrl: string;
    title: string;
    content: React.ReactNode;
  }) => {
    return (
      <div
        style={{ padding: "0 clamp(.2rem, 6vw, 8rem)" }}
        className="flex flex-col lg:grid lg:grid-cols-11 items-center lg:items-start px-4 sm:px-8 lg:px-32 mt-0 gap-y-6"
      >
        {/* Image Section */}
        <div className="lg:col-span-5 flex justify-center items-center w-full">
          <figure className="mb-4 w-full flex justify-center">
            <img
              className="rounded-lg w-full max-w-[clamp(300px,80vw,600px)] object-cover"
              src={imageUrl}
              alt=""
            />
          </figure>
        </div>
  
        {/* Text Section */}
        <div className="lg:col-start-7 lg:col-span-5 w-full">
          <p className="h1 text-custom-secolor animated-content text-left">{title}</p>
          <div className="custom__divider pb-4">
            <h1></h1>
          </div>
          <p className="text-left lg:text-justify break-normal tracking-normal leading-loose content-home mx-auto max-w-4xl word-spacing-normal">
            {content}
          </p>
        </div>
      </div>
    );
  };
  
  export default HomePageImageContent;
  