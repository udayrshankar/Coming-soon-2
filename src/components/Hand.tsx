const ScalingImage = () => {
  return (
    <div
      className="flex justify-center items-center h-screen relative overflow-hidden">
      {/* Test gradient (NO BLUR YET) */}
      <div
        className="absolute inset-0 -z-10"
        style={{
            background:
            "radial-gradient(circle at 20% 20%, red 0%, blue 100%)",
        }}
        ></div>



      <img
        src="https://framerusercontent.com/images/zFmXK3aPTE8yWO3mW4zljkgqmhw.png?scale-down-to=1024"
        alt="Scaling Animation"
        style={{
          width: "500px",
          animation: "scaleLoop 3s ease-in-out infinite",
        }}
        className="relative z-20"
      />
    </div>
  );
};

export default ScalingImage;
