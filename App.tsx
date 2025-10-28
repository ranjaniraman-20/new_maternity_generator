
import React, { useState, useCallback } from 'react';
import { Style, DressStyle, Accessory, Color } from './types';
import { STYLES, DRESS_STYLES, ACCESSORIES, COLORS } from './constants';
import { generateMaternityPhoto } from './services/geminiService';
import ImageUploader from './components/ImageUploader';
import StyleSelector from './components/StyleSelector';
import OutfitCustomizer from './components/OutfitCustomizer';
import LoadingIndicator from './components/LoadingIndicator';
import ResultDisplay from './components/ResultDisplay';

const App: React.FC = () => {
  const [faceImage, setFaceImage] = useState<string | null>(null);
  const [selectedStyle, setSelectedStyle] = useState<Style>(STYLES[0]);
  const [selectedDress, setSelectedDress] = useState<DressStyle>(DRESS_STYLES[0]);
  const [selectedColor, setSelectedColor] = useState<Color>(COLORS[0]);
  const [selectedAccessory, setSelectedAccessory] = useState<Accessory | null>(null);

  const [generatedImage, setGeneratedImage] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const handleGenerate = useCallback(async () => {
    if (!faceImage) {
      setError('Please upload a photo of your face first.');
      return;
    }

    setIsLoading(true);
    setError(null);
    setGeneratedImage(null);

    try {
      const result = await generateMaternityPhoto(
        faceImage,
        selectedStyle,
        selectedDress,
        selectedColor,
        selectedAccessory
      );
      setGeneratedImage(result);
    } catch (err) {
      console.error(err);
      setError('Sorry, something went wrong while generating the image. Please try again.');
    } finally {
      setIsLoading(false);
    }
  }, [faceImage, selectedStyle, selectedDress, selectedColor, selectedAccessory]);

  const handleReset = () => {
    setGeneratedImage(null);
    setError(null);
    setIsLoading(false);
  };

  const handleNewProject = () => {
    setFaceImage(null);
    setSelectedStyle(STYLES[0]);
    setSelectedDress(DRESS_STYLES[0]);
    setSelectedColor(COLORS[0]);
    setSelectedAccessory(null);
    setGeneratedImage(null);
    setIsLoading(false);
    setError(null);
  };
  
  return (
    <div className="min-h-screen font-sans text-gray-800 bg-pink-50">
      <div className="container mx-auto max-w-lg p-4 pb-28">
        <header className="text-center my-6">
          <h1 className="text-4xl font-bold text-pink-500 tracking-tight">Maternity Glow</h1>
          <p className="text-gray-500 mt-2">Create your dream maternity photo in seconds.</p>
        </header>

        {isLoading ? (
          <LoadingIndicator />
        ) : generatedImage ? (
          <ResultDisplay 
            image={generatedImage} 
            onTryAgain={handleReset}
            onNewProject={handleNewProject}
          />
        ) : (
          <main className="space-y-8">
            <Step title="1. Upload Your Photo">
              <ImageUploader onImageUpload={setFaceImage} currentImage={faceImage} />
            </Step>
            
            <Step title="2. Choose a Style">
              <StyleSelector 
                styles={STYLES} 
                selectedStyle={selectedStyle} 
                onSelectStyle={setSelectedStyle} 
              />
            </Step>

            <Step title="3. Customize Your Outfit">
              <OutfitCustomizer
                dressStyles={DRESS_STYLES}
                colors={COLORS}
                accessories={ACCESSORIES}
                selectedDress={selectedDress}
                onSelectDress={setSelectedDress}
                selectedColor={selectedColor}
                onSelectColor={setSelectedColor}
                selectedAccessory={selectedAccessory}
                onSelectAccessory={setSelectedAccessory}
              />
            </Step>

            {error && <p className="text-center text-red-500">{error}</p>}
          </main>
        )}
      </div>

      {!isLoading && !generatedImage && (
        <footer className="fixed bottom-0 left-0 right-0 bg-white/80 backdrop-blur-sm p-4 border-t border-gray-200">
          <div className="container mx-auto max-w-lg">
            <button
              onClick={handleGenerate}
              disabled={!faceImage}
              className="w-full bg-pink-500 hover:bg-pink-600 text-white font-bold py-4 px-4 rounded-xl shadow-lg transition-all duration-300 disabled:bg-gray-300 disabled:cursor-not-allowed disabled:shadow-none"
            >
              Generate Photo
            </button>
          </div>
        </footer>
      )}
    </div>
  );
};

interface StepProps {
  title: string;
  children: React.ReactNode;
}

const Step: React.FC<StepProps> = ({ title, children }) => (
  <section className="bg-white p-6 rounded-2xl shadow-md">
    <h2 className="text-2xl font-semibold text-gray-700 mb-4">{title}</h2>
    {children}
  </section>
);


export default App;
