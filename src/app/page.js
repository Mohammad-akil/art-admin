"use client";
import React, { useEffect, useState } from "react";

const Home = () => {
  const [titleName, setTitleName] = useState("Home");
  const [imageName, setImageName] = useState("test image");
  const [imageUrl, setImageUrl] = useState(
    "https://pub-408f1812399b4769a932db62a56b1aea.r2.dev/jigglypuffphonelink2.svg"
  );
  const [iPadImageUrl, setIpadImageUrl] = useState(
    "https://pub-408f1812399b4769a932db62a56b1aea.r2.dev/jigglypuffpadlink2.svg"
  );

  const [singleLine, setSingleLine] = useState(false);
  const [groupNeeded, setGroupNeeded] = useState(true);
  const [shapeColorNeeded, setShapeColorNeeded] = useState(false);

  const [layer, setLayer] = useState([]);
  const [layerCount, setLayerCount] = useState("");

  const [layerStrokeColor, setLayerStrokeColor] = useState([]);
  const [borderNeeded, setBorderNeeded] = useState([]);
  const [layerFillingColor, setLayerFillingColor] = useState([]);
  const [brushColor, setBrushColor] = useState([]);
  const [brushSize, setBrushSize] = useState([]);
  const [zoomFactor, setZoomFactor] = useState([]);
  const [iPadZoomFactor, setIPadZoomFactor] = useState([]);
  const [contentScaleFactor, setContentScaleFactor] = useState([]);
  const [shapeSize, setShapeSize] = useState([]);

  const [filledShape, setFilledShape] = useState([]);
  const [filledShapeInput, setFilledShapeInput] = useState("");

  const [blinkAnimation, setBlinkAnimation] = useState([]);
  const [blinkAnimationInput, setBlinkAnimationInput] = useState("");

  const [lineDrawingAnimation, setLineDrawingAnimation] = useState([]);
  const [lineDrawingAnimationInput, setLineDrawingAnimationInput] =
    useState("");

  const [strokeGroups, setStrokeGroups] = useState([]);
  const [strokeGroupCount, setStrokeGroupCount] = useState("");

  const [empty, setEmpty] = useState([]);
  const [emptyInput, setEmptyInput] = useState("");

  const [formattedJson, setFormattedJson] = useState({});

  // Generate layers based on user input count
  const generateLayers = () => {
    const count = parseInt(layerCount);
    if (isNaN(count) || count <= 0) return alert("Enter a valid layer count!");

    const newLayers = Array.from({ length: count }, (_, i) =>
      i === 0 ? [0, 1] : [i + 1]
    );
    setLayer(newLayers);

    // Initialize all dependent arrays
    setLayerStrokeColor(Array(count).fill("#FFFFFF"));
    setLayerFillingColor(Array(count).fill("#FFFFFF"));
    setBrushColor(Array(count).fill("#000000"));
    setBorderNeeded(Array(count).fill(false));

    setBrushSize(Array(count).fill(1.0));
    setZoomFactor(Array(count).fill(1.0));
    setIPadZoomFactor(Array(count).fill(1.0));
    setContentScaleFactor(Array(count).fill(1.0));
    setShapeSize(Array(count).fill(true));
  };

  // Add new sub-array
  const addNewLayer = () => {
    setLayer((prev) => [...prev, []]);
    setLayerStrokeColor((prev) => [...prev, "#FFFFFF"]);
    setLayerFillingColor((prev) => [...prev, "#FFFFFF"]);
    setBrushColor((prev) => [...prev, "#000000"]);
    setBorderNeeded((prev) => [...prev, false]);

    setBrushSize((prev) => [...prev, 1.0]);
    setZoomFactor((prev) => [...prev, 1.0]);
    setIPadZoomFactor((prev) => [...prev, 1.0]);
    setContentScaleFactor((prev) => [...prev, 1.0]);
    setShapeSize((prev) => [...prev, true]);
  };

  // Add number to a sub-array
  const addNumberToLayer = (layerIndex) => {
    const newNum = prompt("Enter a number to add:");
    if (newNum === null || isNaN(Number(newNum))) return;
    setLayer((prev) =>
      prev.map((arr, i) => (i === layerIndex ? [...arr, Number(newNum)] : arr))
    );
  };

  // Remove number from sub-array
  const removeNumber = (layerIndex, numIndex) => {
    setLayer((prev) =>
      prev.map((arr, i) =>
        i === layerIndex ? arr.filter((_, j) => j !== numIndex) : arr
      )
    );
  };

  // Remove entire sub-array
  const removeLayer = (layerIndex) => {
    setLayer((prev) => prev.filter((_, i) => i !== layerIndex));
    setLayerStrokeColor((prev) => prev.filter((_, i) => i !== layerIndex));
    setLayerFillingColor((prev) => prev.filter((_, i) => i !== layerIndex));
    setBrushColor((prev) => prev.filter((_, i) => i !== layerIndex));
    setBorderNeeded((prev) => prev.filter((_, i) => i !== layerIndex));
    setBrushSize((prev) => prev.filter((_, i) => i !== layerIndex));
    setZoomFactor((prev) => prev.filter((_, i) => i !== layerIndex));
    setIPadZoomFactor((prev) => prev.filter((_, i) => i !== layerIndex));
    setContentScaleFactor((prev) => prev.filter((_, i) => i !== layerIndex));
    setShapeSize((prev) => prev.filter((_, i) => i !== layerIndex));
  };

  // Generate stroke groups based on user input count
  const generateStrokeGroups = () => {
    const count = parseInt(strokeGroupCount);
    if (isNaN(count) || count <= 0)
      return alert("Enter a valid stroke group count!");
    const newGroups = Array.from({ length: count }, (_, i) =>
      i === 0 ? [0] : [i + 1]
    );
    setStrokeGroups(newGroups);
  };

  // Add new empty group
  const addNewStrokeGroup = () => {
    setStrokeGroups((prev) => [...prev, []]);
  };

  // Add number to a group
  const addNumberToStrokeGroup = (groupIndex) => {
    const newNum = prompt("Enter a number to add:");
    if (newNum === null || isNaN(Number(newNum))) return;
    setStrokeGroups((prev) =>
      prev.map((arr, i) => (i === groupIndex ? [...arr, Number(newNum)] : arr))
    );
  };

  // Remove number from a group
  const removeNumberFromStrokeGroup = (groupIndex, numIndex) => {
    setStrokeGroups((prev) =>
      prev.map((arr, i) =>
        i === groupIndex ? arr.filter((_, j) => j !== numIndex) : arr
      )
    );
  };

  // Remove entire group
  const removeStrokeGroup = (groupIndex) => {
    setStrokeGroups((prev) => prev.filter((_, i) => i !== groupIndex));
  };

  // Auto-generate JSON preview
  useEffect(() => {
    const json = {
      title: titleName,
      image: imageName,
      imageUrl,
      iPadImageUrl,
      singleLine,
      groupNeeded,
      shapeColorNeeded,
      layer,
      empty,
      strokeGroups,
      filledshape: filledShape,
      blinkanimation: blinkAnimation,
      linedrawinganimation: lineDrawingAnimation,
      layerStrokeColor,
      layerFillingColor,
      brushColor,
      borderNeeded,
      shapeSize,
    };

    setFormattedJson(json);
  }, [
    titleName,
    imageName,
    imageUrl,
    iPadImageUrl,
    singleLine,
    groupNeeded,
    shapeColorNeeded,
    layer,
    empty,
    strokeGroups,
    filledShape,
    blinkAnimation,
    lineDrawingAnimation,
    borderNeeded,
    layerStrokeColor,
    layerFillingColor,
    brushColor,
    borderNeeded,
    shapeSize,
  ]);

  return (
    <div className="border border-white h-screen bg-white p-4">
      <p className="text-black font-semibold mb-4 text-lg">Home</p>

      <div className="flex flex-row justify-between gap-4 h-[90%]">
        {/* Input Section */}
        <div className="border border-black flex-1 p-4 flex flex-col gap-4 rounded overflow-auto">
          {/* Text Inputs */}
          <div>
            <label className="text-black text-sm">Title</label>
            <input
              value={titleName}
              onChange={(e) => setTitleName(e.target.value)}
              className="text-black border border-gray-400 p-2 rounded w-full"
            />
          </div>

          <div>
            <label className="text-black text-sm">Image</label>
            <input
              value={imageName}
              onChange={(e) => setImageName(e.target.value)}
              className="text-black border border-gray-400 p-2 rounded w-full"
            />
          </div>

          <div>
            <label className="text-black text-sm">Image URL</label>
            <input
              value={imageUrl}
              onChange={(e) => setImageUrl(e.target.value)}
              className="text-black border border-gray-400 p-2 rounded w-full"
            />
          </div>

          <div>
            <label className="text-black text-sm">iPad Image URL</label>
            <input
              value={iPadImageUrl}
              onChange={(e) => setIpadImageUrl(e.target.value)}
              className="text-black border border-gray-400 p-2 rounded w-full"
            />
          </div>

          {/* Toggles */}
          <div className="flex flex-col gap-2 mt-2">
            <label className="text-black text-sm flex items-center gap-2">
              <input
                type="checkbox"
                checked={singleLine}
                onChange={() => setSingleLine(!singleLine)}
              />
              Single Line
            </label>

            <label className="text-black text-sm flex items-center gap-2">
              <input
                type="checkbox"
                checked={groupNeeded}
                onChange={() => setGroupNeeded(!groupNeeded)}
              />
              Group Needed
            </label>

            <label className="text-black text-sm flex items-center gap-2">
              <input
                type="checkbox"
                checked={shapeColorNeeded}
                onChange={() => setShapeColorNeeded(!shapeColorNeeded)}
              />
              Shape Color Needed
            </label>
          </div>

          {/* Layer Section */}
          <div className="mt-4">
            <p className="text-black font-semibold mb-2">Layer Generator</p>

            <div className="flex gap-2 mb-2">
              <input
                type="number"
                placeholder="Enter layer count"
                value={layerCount}
                onChange={(e) => setLayerCount(e.target.value)}
                className="text-black border border-gray-400 p-2 rounded w-full"
              />
              <button
                onClick={generateLayers}
                className="bg-green-600 text-white px-3 py-2 rounded"
              >
                Generate
              </button>
            </div>

            {layer.map((arr, i) => (
              <div
                key={i}
                className="flex flex-wrap items-center gap-2 border border-gray-400 rounded p-2 mb-2"
              >
                <p className="text-black font-medium">[{i}]</p>
                {arr.map((num, j) => (
                  <span
                    key={j}
                    className="text-black bg-gray-200 px-2 py-1 rounded cursor-pointer"
                    onClick={() => removeNumber(i, j)}
                    title="Click to remove"
                  >
                    {num}
                  </span>
                ))}
                <button
                  onClick={() => addNumberToLayer(i)}
                  className="bg-blue-500 text-white px-2 py-1 rounded"
                >
                  + Add Number
                </button>
                <button
                  onClick={() => removeLayer(i)}
                  className="bg-red-500 text-white px-2 py-1 rounded"
                >
                  Remove Layer
                </button>
              </div>
            ))}

            <button
              onClick={addNewLayer}
              className="bg-blue-600 text-white px-3 py-2 rounded mt-2"
            >
              + Add New Layer
            </button>
          </div>

          {/* 🎨 Layer Stroke Colors */}
          <div className="mt-4">
            <p className="text-black font-semibold mb-2">Layer Stroke Colors</p>
            <div className="flex flex-wrap gap-3">
              {layerStrokeColor.map((color, index) => (
                <div key={index} className="flex flex-col items-center">
                  <input
                    type="color"
                    value={color}
                    onChange={(e) => {
                      const newColors = [...layerStrokeColor];
                      newColors[index] = e.target.value;
                      setLayerStrokeColor(newColors);
                    }}
                    className="w-10 h-10 cursor-pointer border border-gray-300 rounded"
                  />
                  <p className="text-black text-xs mt-1">#{index}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Layer Filling Color Section */}
          <div className="mt-6">
            <p className="text-black font-semibold mb-2">
              Layer Filling Colors
            </p>
            <div className="flex flex-wrap gap-4">
              {layerFillingColor.map((color, i) => (
                <div key={i} className="flex flex-col items-center">
                  <p className="text-black text-xs mb-1">Layer {i}</p>
                  <input
                    type="color"
                    value={color}
                    onChange={(e) =>
                      setLayerFillingColor((prev) =>
                        prev.map((c, idx) => (idx === i ? e.target.value : c))
                      )
                    }
                    className="w-10 h-10 cursor-pointer rounded border border-gray-400"
                  />
                </div>
              ))}
            </div>
          </div>

          {/* Brush Color Section */}
          <div className="mt-6">
            <p className="text-black font-semibold mb-2">Brush Colors</p>
            <div className="flex flex-wrap gap-4">
              {brushColor.map((color, i) => (
                <div key={i} className="flex flex-col items-center">
                  <p className="text-black text-xs mb-1">Layer {i}</p>
                  <input
                    type="color"
                    value={color}
                    onChange={(e) =>
                      setBrushColor((prev) =>
                        prev.map((c, idx) => (idx === i ? e.target.value : c))
                      )
                    }
                    className="w-10 h-10 cursor-pointer rounded border border-gray-400"
                  />
                </div>
              ))}
            </div>
          </div>

          {/* Layer Advanced Settings */}
          <div className="mt-4">
            <p className="text-black font-semibold mb-2">Layer Settings</p>

            {layer.map((_, i) => (
              <div
                key={i}
                className="flex flex-col border border-gray-300 p-3 mb-3 rounded-lg bg-gray-50"
              >
                <p className="text-black font-medium mb-2">Layer {i + 1}</p>

                <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
                  {/* Brush Size */}
                  <div className="flex flex-col">
                    <label className="text-black text-xs mb-1">
                      Brush Size
                    </label>
                    <input
                      type="number"
                      step="0.1"
                      value={brushSize[i]}
                      onChange={(e) => {
                        const val = parseFloat(e.target.value);
                        setBrushSize((prev) =>
                          prev.map((v, idx) => (idx === i ? val : v))
                        );
                      }}
                      className="text-black border border-gray-400 rounded px-2 py-1 w-full"
                    />
                  </div>

                  {/* Zoom Factor */}
                  <div className="flex flex-col">
                    <label className="text-black text-xs mb-1">
                      Zoom Factor
                    </label>
                    <input
                      type="number"
                      step="0.1"
                      value={zoomFactor[i]}
                      onChange={(e) => {
                        const val = parseFloat(e.target.value);
                        setZoomFactor((prev) =>
                          prev.map((v, idx) => (idx === i ? val : v))
                        );
                      }}
                      className="text-black border border-gray-400 rounded px-2 py-1 w-full"
                    />
                  </div>

                  {/* iPad Zoom Factor */}
                  <div className="flex flex-col">
                    <label className="text-black text-xs mb-1">iPad Zoom</label>
                    <input
                      type="number"
                      step="0.1"
                      value={iPadZoomFactor[i]}
                      onChange={(e) => {
                        const val = parseFloat(e.target.value);
                        setIPadZoomFactor((prev) =>
                          prev.map((v, idx) => (idx === i ? val : v))
                        );
                      }}
                      className="text-black border border-gray-400 rounded px-2 py-1 w-full"
                    />
                  </div>

                  {/* Content Scale Factor */}
                  <div className="flex flex-col">
                    <label className="text-black text-xs mb-1">
                      Scale Factor
                    </label>
                    <input
                      type="number"
                      step="0.1"
                      value={contentScaleFactor[i]}
                      onChange={(e) => {
                        const val = parseFloat(e.target.value);
                        setContentScaleFactor((prev) =>
                          prev.map((v, idx) => (idx === i ? val : v))
                        );
                      }}
                      className="text-black border border-gray-400 rounded px-2 py-1 w-full"
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Filled Shape */}
          <div className="mt-2">
            <label className="text-black block mb-1">
              Filled Shape (comma separated):
            </label>
            <input
              value={filledShapeInput}
              onChange={(e) => {
                const value = e.target.value;
                setFilledShapeInput(value);

                const numbers = value
                  .split(",")
                  .map((n) => parseInt(n.trim()))
                  .filter((n) => !isNaN(n));
                setFilledShape(numbers);
              }}
              placeholder="e.g. 1,2,4,5,6,7"
              className="text-black border border-gray-400 px-2 py-1 w-full"
            />
          </div>

          {/* Blink Animation */}
          <div className="mt-2">
            <label className="text-black block mb-1">
              Blink Animation (comma separated):
            </label>
            <input
              value={blinkAnimationInput}
              onChange={(e) => {
                const value = e.target.value;
                setBlinkAnimationInput(value);
                const numbers = value
                  .split(",")
                  .map((n) => parseInt(n.trim()))
                  .filter((n) => !isNaN(n));
                setBlinkAnimation(numbers);
              }}
              placeholder="e.g. 1,2,4,5,6,7"
              className="text-black border border-gray-400 px-2 py-1 w-full"
            />
          </div>

          {/* Line Drawing Animation */}
          <div className="mt-2">
            <label className="text-black block mb-1">
              Line Drawing Animation (comma separated):
            </label>
            <input
              value={lineDrawingAnimationInput}
              onChange={(e) => {
                const value = e.target.value;
                setLineDrawingAnimationInput(value);
                const numbers = value
                  .split(",")
                  .map((n) => parseInt(n.trim()))
                  .filter((n) => !isNaN(n));
                setLineDrawingAnimation(numbers);
              }}
              placeholder="e.g. 0,3"
              className="text-black border border-gray-400 px-2 py-1 w-full"
            />
          </div>

          {/* Stroke Groups Section */}
          <div className="mt-6">
            <p className="text-black font-semibold mb-2">
              Stroke Groups Generator
            </p>

            <div className="flex gap-2 mb-2">
              <input
                type="number"
                placeholder="Enter stroke group count"
                value={strokeGroupCount}
                onChange={(e) => setStrokeGroupCount(e.target.value)}
                className="text-black border border-gray-400 p-2 rounded w-full"
              />
              <button
                onClick={generateStrokeGroups}
                className="bg-green-600 text-white px-3 py-2 rounded"
              >
                Generate
              </button>
            </div>

            {strokeGroups.map((arr, i) => (
              <div
                key={i}
                className="flex flex-wrap items-center gap-2 border border-gray-400 rounded p-2 mb-2"
              >
                <p className="text-black font-medium">[{i}]</p>
                {arr.map((num, j) => (
                  <span
                    key={j}
                    className="text-black bg-gray-200 px-2 py-1 rounded cursor-pointer"
                    onClick={() => removeNumberFromStrokeGroup(i, j)}
                    title="Click to remove"
                  >
                    {num}
                  </span>
                ))}
                <button
                  onClick={() => addNumberToStrokeGroup(i)}
                  className="bg-blue-500 text-white px-2 py-1 rounded"
                >
                  + Add Number
                </button>
                <button
                  onClick={() => removeStrokeGroup(i)}
                  className="bg-red-500 text-white px-2 py-1 rounded"
                >
                  Remove Group
                </button>
              </div>
            ))}

            <button
              onClick={addNewStrokeGroup}
              className="bg-blue-600 text-white px-3 py-2 rounded mt-2"
            >
              + Add New Group
            </button>
          </div>

          {/* Empty */}
          <div className="mt-2">
            <label className="text-black block mb-1">
              Empty (comma separated):
            </label>
            <input
              value={emptyInput}
              onChange={(e) => {
                const value = e.target.value;
                setEmptyInput(value);

                const numbers = value
                  .split(",")
                  .map((n) => parseInt(n.trim()))
                  .filter((n) => !isNaN(n));
                setEmpty(numbers);
              }}
              placeholder="e.g. 0,1"
              className="text-black border border-gray-400 px-2 py-1 w-full"
            />
          </div>

          {/* Border Needed Section */}
          <div className="mt-6">
            <p className="text-black font-semibold mb-2">
              Border Needed (Toggle for each layer)
            </p>

            <div className="flex flex-wrap gap-2">
              {borderNeeded.map((val, i) => (
                <div
                  key={i}
                  className="flex flex-col items-center justify-center border border-gray-400 rounded p-2"
                >
                  <p className="text-black text-xs mb-1">Layer {i}</p>
                  <button
                    onClick={() =>
                      setBorderNeeded((prev) =>
                        prev.map((v, idx) => (idx === i ? !v : v))
                      )
                    }
                    className={`px-3 py-2 rounded text-white ${
                      val ? "bg-green-600" : "bg-gray-500"
                    }`}
                  >
                    {val ? "True" : "False"}
                  </button>
                </div>
              ))}
            </div>
          </div>

          {/* Shape Size Section */}
          <div className="mt-6">
            <p className="text-black font-semibold mb-2">
              Shape Size (Toggle for each layer)
            </p>

            <div className="flex flex-wrap gap-2">
              {shapeSize.map((val, i) => (
                <div
                  key={i}
                  className="flex flex-col items-center justify-center border border-gray-400 rounded p-2"
                >
                  <p className="text-black text-xs mb-1">Layer {i}</p>
                  <button
                    onClick={() =>
                      setShapeSize((prev) =>
                        prev.map((v, idx) => (idx === i ? !v : v))
                      )
                    }
                    className={`px-3 py-2 rounded text-white ${
                      val ? "bg-green-600" : "bg-gray-500"
                    }`}
                  >
                    {val ? "True" : "False"}
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* JSON Output */}
        <div className="border border-black flex-1 p-4 bg-gray-100 rounded overflow-auto relative">
          {/* Copy Button */}
          <button
            onClick={() => {
              navigator.clipboard.writeText(
                JSON.stringify(formattedJson, null, 2)
              );
              alert("✅ JSON copied to clipboard!");
            }}
            className="absolute top-3 right-3 bg-blue-600 hover:bg-blue-700 text-white text-xs px-3 py-1 rounded shadow"
          >
            Copy
          </button>

          <pre className="text-black text-sm  whitespace-pre-wrap break-words">
            {JSON.stringify(formattedJson, null, 2)}
          </pre>
        </div>
      </div>
    </div>
  );
};

export default Home;
