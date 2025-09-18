import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";
import { Badge } from "@/components/ui/badge";
import {
  Loader2,
  ChefHat,
  Sparkles,
  ShoppingCart,
  Heart,
  Globe,
  Target,
  Users,
  X,
  Trash2,
  Clock,
  Users as UsersIcon,
  ChevronDown,
  ChevronUp,
} from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { SpoonRecipe } from "@/components/recipes/RecipeCard";

interface SurveyData {
  query: string;
  diet: string[];
  health: string[];
  cuisine: string[];
  maxCalories: number;
  servings: number;
  maxSuggestions: number;
}

interface CartItem {
  id: string;
  name: string;
  quantity?: string;
  recipeId?: number;
  recipeTitle?: string;
}

export default function StandaloneRecipeSurvey() {
  const { toast } = useToast();
  const [loading, setLoading] = useState(false);
  const [recipes, setRecipes] = useState<SpoonRecipe[]>([]);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [showCart, setShowCart] = useState(false);
  const [expandedRecipes, setExpandedRecipes] = useState<Set<number>>(
    new Set()
  );
  const [surveyData, setSurveyData] = useState<SurveyData>({
    query: "",
    diet: [],
    health: [],
    cuisine: [],
    maxCalories: 500,
    servings: 4,
    maxSuggestions: 5,
  });

  const dietOptions = [
    { value: "vegetarian", label: "Vegetarian", icon: "🥬" },
    { value: "vegan", label: "Vegan", icon: "🌱" },
    { value: "keto", label: "Keto", icon: "🥑" },
    { value: "paleo", label: "Paleo", icon: "🥩" },
    { value: "mediterranean", label: "Mediterranean", icon: "🫒" },
    { value: "low-carb", label: "Low Carb", icon: "🥗" },
    { value: "low-fat", label: "Low Fat", icon: "🐟" },
  ];

  const healthOptions = [
    { value: "gluten-free", label: "Gluten Free", icon: "🌾" },
    { value: "dairy-free", label: "Dairy Free", icon: "🥛" },
    { value: "nut-free", label: "Nut Free", icon: "🥜" },
    { value: "soy-free", label: "Soy Free", icon: "🫘" },
    { value: "low-sodium", label: "Low Sodium", icon: "🧂" },
    { value: "sugar-free", label: "Sugar Free", icon: "🍯" },
    { value: "egg-free", label: "Egg Free", icon: "🥚" },
  ];

  const cuisineOptions = [
    { value: "italian", label: "Italian", icon: "🍝" },
    { value: "mexican", label: "Mexican", icon: "🌮" },
    { value: "asian", label: "Asian", icon: "🍜" },
    { value: "indian", label: "Indian", icon: "🍛" },
    { value: "mediterranean", label: "Mediterranean", icon: "🫒" },
    { value: "american", label: "American", icon: "🍔" },
    { value: "french", label: "French", icon: "🥐" },
    { value: "thai", label: "Thai", icon: "🌶️" },
  ];

  const handleDietChange = (diet: string, checked: boolean) => {
    setSurveyData((prev) => ({
      ...prev,
      diet: checked
        ? [...prev.diet, diet]
        : prev.diet.filter((d) => d !== diet),
    }));
  };

  const handleHealthChange = (health: string, checked: boolean) => {
    setSurveyData((prev) => ({
      ...prev,
      health: checked
        ? [...prev.health, health]
        : prev.health.filter((h) => h !== health),
    }));
  };

  const handleCuisineChange = (cuisine: string, checked: boolean) => {
    setSurveyData((prev) => ({
      ...prev,
      cuisine: checked
        ? [...prev.cuisine, cuisine]
        : prev.cuisine.filter((c) => c !== cuisine),
    }));
  };

  const generateRecipes = async () => {
    if (!surveyData.query.trim()) {
      toast({
        title: "Missing Information",
        description: "Please enter what you'd like to cook or eat.",
        variant: "destructive",
      });
      return;
    }

    setLoading(true);
    try {
      // Prepare parameters for Spoonacular API
      const params = new URLSearchParams({
        apiKey: "af447cdb0cf2452c988ccb02d658782c",
        addRecipeInformation: "true",
        fillIngredients: "true",
        number: "12",
      });

      // Add survey data to parameters
      if (surveyData.query) {
        params.append("query", surveyData.query);
      }
      if (surveyData.diet && surveyData.diet.length > 0) {
        params.append("diet", surveyData.diet[0]);
      }
      if (surveyData.health && surveyData.health.length > 0) {
        const intolerancesMap: { [key: string]: string } = {
          "gluten-free": "gluten",
          "dairy-free": "dairy",
          "nut-free": "tree nut",
          "soy-free": "soy",
          "low-sodium": "sodium",
        };
        const intolerance = intolerancesMap[surveyData.health[0]];
        if (intolerance) {
          params.append("intolerances", intolerance);
        }
      }
      if (surveyData.cuisine && surveyData.cuisine.length > 0) {
        params.append("cuisine", surveyData.cuisine[0]);
      }
      if (surveyData.maxCalories) {
        params.append("maxCalories", surveyData.maxCalories.toString());
      }

      // Call Spoonacular API
      const response = await fetch(
        `https://api.spoonacular.com/recipes/complexSearch?${params}`
      );

      if (!response.ok) {
        throw new Error("Failed to fetch recipes from Spoonacular API");
      }

      const data = await response.json();
      const recipeResults = data.results || [];

      // Transform the data to match our RecipeCard format
      const transformedRecipes: SpoonRecipe[] = recipeResults.map(
        (recipe: any) => ({
          id: recipe.id,
          title: recipe.title,
          image: recipe.image,
          readyInMinutes: recipe.readyInMinutes,
          servings: recipe.servings,
          summary: recipe.summary,
          instructions: recipe.instructions,
          ingredients:
            recipe.extendedIngredients
              ?.map((ing: any) => ing.original)
              .join(", ") || "",
        })
      );

      setRecipes(transformedRecipes);
      toast({
        title: "Recipes Generated!",
        description: `Found ${transformedRecipes.length} recipes based on your preferences.`,
      });
    } catch (error) {
      console.error("Error generating recipes:", error);
      toast({
        title: "Error",
        description: "Failed to generate recipes. Please try again.",
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  // Cart management functions
  const addToCart = (
    ingredients: string[],
    recipeId: number,
    recipeTitle: string
  ) => {
    const newItems: CartItem[] = ingredients.map((ingredient, index) => ({
      id: `${recipeId}-${index}-${Date.now()}`,
      name: ingredient,
      recipeId,
      recipeTitle,
    }));

    setCart((prev) => [...prev, ...newItems]);
    toast({
      title: "Added to Cart!",
      description: `Added ${ingredients.length} ingredients from "${recipeTitle}" to your shopping cart.`,
    });
  };

  const removeFromCart = (itemId: string) => {
    setCart((prev) => prev.filter((item) => item.id !== itemId));
    toast({
      title: "Removed from Cart",
      description: "Item removed from your shopping cart.",
    });
  };

  const clearCart = () => {
    setCart([]);
    toast({
      title: "Cart Cleared",
      description: "All items have been removed from your shopping cart.",
    });
  };

  const getCartSummary = () => {
    const uniqueItems = cart.reduce((acc, item) => {
      const existing = acc.find(
        (i) => i.name.toLowerCase() === item.name.toLowerCase()
      );
      if (existing) {
        existing.count = (existing.count || 1) + 1;
      } else {
        acc.push({ ...item, count: 1 });
      }
      return acc;
    }, [] as (CartItem & { count: number })[]);

    return uniqueItems;
  };

  const toggleRecipeExpansion = (recipeId: number) => {
    setExpandedRecipes((prev) => {
      const newSet = new Set(prev);
      if (newSet.has(recipeId)) {
        newSet.delete(recipeId);
      } else {
        newSet.add(recipeId);
      }
      return newSet;
    });
  };

  const splitIngredients = (
    ingredients: string | null | undefined
  ): string[] => {
    if (!ingredients) return [];
    return ingredients
      .split(",")
      .map((s) => s.replace(/^["']|["']$/g, "").trim())
      .filter(Boolean);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-blue-50 p-6">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="flex justify-between items-center mb-4">
            <div></div>
            <div className="w-16 h-16 bg-gradient-to-r from-green-100 to-blue-200 rounded-full flex items-center justify-center">
              <ShoppingCart className="w-8 h-8 text-green-600" />
            </div>
            <Button
              onClick={() => setShowCart(!showCart)}
              variant="outline"
              className="relative"
            >
              <ShoppingCart className="w-4 h-4 mr-2" />
              Cart
              {cart.length > 0 && (
                <Badge className="absolute -top-2 -right-2 bg-red-500 text-white text-xs">
                  {cart.length}
                </Badge>
              )}
            </Button>
          </div>
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            Personalized Recipe Generator
          </h1>
          <p className="text-gray-600">
            Tell us about your preferences and we'll generate personalized
            recipes for you
          </p>
        </div>

        {/* Survey Form */}
        <div className="space-y-6">
          {/* What would you like to cook? */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <ChefHat className="w-5 h-5 text-green-600" />
                What would you like to cook or eat?
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                <Label htmlFor="query">Describe your meal preferences</Label>
                <Input
                  id="query"
                  placeholder="e.g., healthy breakfast, quick dinner, comfort food..."
                  value={surveyData.query}
                  onChange={(e) =>
                    setSurveyData((prev) => ({
                      ...prev,
                      query: e.target.value,
                    }))
                  }
                  className="w-full"
                />
                <p className="text-sm text-gray-500">
                  Be specific about what you're craving or what type of meals
                  you want to plan
                </p>
              </div>
            </CardContent>
          </Card>

          {/* Dietary Preferences */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Heart className="w-5 h-5 text-red-500" />
                Dietary Preferences
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
                {dietOptions.map((option) => (
                  <div
                    key={option.value}
                    className="flex items-center space-x-2"
                  >
                    <Checkbox
                      id={`diet-${option.value}`}
                      checked={surveyData.diet.includes(option.value)}
                      onCheckedChange={(checked) =>
                        handleDietChange(option.value, checked as boolean)
                      }
                    />
                    <Label
                      htmlFor={`diet-${option.value}`}
                      className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                    >
                      {option.icon} {option.label}
                    </Label>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Health Restrictions */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Target className="w-5 h-5 text-blue-500" />
                Health Restrictions
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
                {healthOptions.map((option) => (
                  <div
                    key={option.value}
                    className="flex items-center space-x-2"
                  >
                    <Checkbox
                      id={`health-${option.value}`}
                      checked={surveyData.health.includes(option.value)}
                      onCheckedChange={(checked) =>
                        handleHealthChange(option.value, checked as boolean)
                      }
                    />
                    <Label
                      htmlFor={`health-${option.value}`}
                      className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                    >
                      {option.icon} {option.label}
                    </Label>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Cuisine Preferences */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Globe className="w-5 h-5 text-purple-500" />
                Cuisine Preferences
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
                {cuisineOptions.map((option) => (
                  <div
                    key={option.value}
                    className="flex items-center space-x-2"
                  >
                    <Checkbox
                      id={`cuisine-${option.value}`}
                      checked={surveyData.cuisine.includes(option.value)}
                      onCheckedChange={(checked) =>
                        handleCuisineChange(option.value, checked as boolean)
                      }
                    />
                    <Label
                      htmlFor={`cuisine-${option.value}`}
                      className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                    >
                      {option.icon} {option.label}
                    </Label>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Additional Preferences */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Users className="w-5 h-5 text-orange-500" />
                Additional Preferences
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="maxCalories">Max Calories per Serving</Label>
                  <Select
                    value={surveyData.maxCalories.toString()}
                    onValueChange={(value) =>
                      setSurveyData((prev) => ({
                        ...prev,
                        maxCalories: parseInt(value),
                      }))
                    }
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="300">300</SelectItem>
                      <SelectItem value="400">400</SelectItem>
                      <SelectItem value="500">500</SelectItem>
                      <SelectItem value="600">600</SelectItem>
                      <SelectItem value="700">700</SelectItem>
                      <SelectItem value="800">800</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="servings">Number of Servings</Label>
                  <Select
                    value={surveyData.servings.toString()}
                    onValueChange={(value) =>
                      setSurveyData((prev) => ({
                        ...prev,
                        servings: parseInt(value),
                      }))
                    }
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="1">1</SelectItem>
                      <SelectItem value="2">2</SelectItem>
                      <SelectItem value="4">4</SelectItem>
                      <SelectItem value="6">6</SelectItem>
                      <SelectItem value="8">8</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="maxSuggestions">Max Recipe Suggestions</Label>
                  <Select
                    value={surveyData.maxSuggestions.toString()}
                    onValueChange={(value) =>
                      setSurveyData((prev) => ({
                        ...prev,
                        maxSuggestions: parseInt(value),
                      }))
                    }
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="3">3</SelectItem>
                      <SelectItem value="5">5</SelectItem>
                      <SelectItem value="8">8</SelectItem>
                      <SelectItem value="10">10</SelectItem>
                      <SelectItem value="12">12</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Generate Button */}
          <div className="flex justify-center">
            <Button
              onClick={generateRecipes}
              disabled={loading}
              size="lg"
              className="bg-gradient-to-r from-green-500 to-blue-500 hover:from-green-600 hover:to-blue-600 text-white px-8 py-3"
            >
              {loading ? (
                <>
                  <Loader2 className="w-5 h-5 mr-2 animate-spin" />
                  Generating Recipes...
                </>
              ) : (
                <>
                  <Sparkles className="w-5 h-5 mr-2" />
                  Generate Personalized Recipes
                </>
              )}
            </Button>
          </div>
        </div>

        {/* Shopping Cart */}
        {showCart && (
          <div className="mt-8">
            <Card>
              <CardHeader>
                <div className="flex justify-between items-center">
                  <CardTitle className="flex items-center gap-2">
                    <ShoppingCart className="w-5 h-5" />
                    Shopping Cart ({cart.length} items)
                  </CardTitle>
                  {cart.length > 0 && (
                    <Button onClick={clearCart} variant="outline" size="sm">
                      <Trash2 className="w-4 h-4 mr-2" />
                      Clear Cart
                    </Button>
                  )}
                </div>
              </CardHeader>
              <CardContent>
                {cart.length === 0 ? (
                  <p className="text-gray-500 text-center py-8">
                    Your cart is empty. Add ingredients from recipes to get
                    started!
                  </p>
                ) : (
                  <div className="space-y-3">
                    {getCartSummary().map((item) => (
                      <div
                        key={item.id}
                        className="flex items-center justify-between p-3 bg-gray-50 rounded-lg"
                      >
                        <div className="flex-1">
                          <p className="font-medium">{item.name}</p>
                          {item.recipeTitle && (
                            <p className="text-sm text-gray-500">
                              From: {item.recipeTitle}
                            </p>
                          )}
                          {item.count > 1 && (
                            <Badge variant="secondary" className="mt-1">
                              {item.count}x
                            </Badge>
                          )}
                        </div>
                        <Button
                          onClick={() => removeFromCart(item.id)}
                          variant="ghost"
                          size="sm"
                        >
                          <X className="w-4 h-4" />
                        </Button>
                      </div>
                    ))}
                  </div>
                )}
              </CardContent>
            </Card>
          </div>
        )}

        {/* Generated Recipes */}
        {recipes.length > 0 && (
          <div className="mt-8">
            <Card>
              <CardHeader>
                <CardTitle>Generated Recipes ({recipes.length})</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                  {recipes.map((recipe) => {
                    const isExpanded = expandedRecipes.has(recipe.id);
                    const ingredients = splitIngredients(recipe.ingredients);
                    const imageUrl = recipe.id
                      ? `https://img.spoonacular.com/recipes/${recipe.id}-636x393.jpg`
                      : recipe.image || "";

                    return (
                      <Card key={recipe.id} className="overflow-hidden">
                        <div className="relative">
                          <img
                            src={imageUrl}
                            alt={recipe.title}
                            className="w-full h-48 object-cover"
                            onError={(e) => {
                              e.currentTarget.src =
                                "https://via.placeholder.com/400x300?text=No+Image";
                            }}
                          />
                          <div className="absolute top-2 right-2 flex gap-1">
                            {recipe.readyInMinutes && (
                              <Badge
                                variant="secondary"
                                className="bg-white/90 text-gray-800"
                              >
                                <Clock className="w-3 h-3 mr-1" />
                                {recipe.readyInMinutes}m
                              </Badge>
                            )}
                            {recipe.servings && (
                              <Badge
                                variant="secondary"
                                className="bg-white/90 text-gray-800"
                              >
                                <UsersIcon className="w-3 h-3 mr-1" />
                                {recipe.servings}
                              </Badge>
                            )}
                          </div>
                        </div>

                        <CardContent className="p-4">
                          <h3 className="font-semibold text-lg mb-2 line-clamp-2">
                            {recipe.title}
                          </h3>

                          {recipe.summary && (
                            <div
                              className="text-sm text-gray-600 mb-3 line-clamp-3"
                              dangerouslySetInnerHTML={{
                                __html: recipe.summary.replace(/<[^>]*>/g, ""),
                              }}
                            />
                          )}

                          <div className="space-y-2">
                            <Button
                              onClick={() => toggleRecipeExpansion(recipe.id)}
                              variant="outline"
                              size="sm"
                              className="w-full"
                            >
                              {isExpanded ? (
                                <>
                                  <ChevronUp className="w-4 h-4 mr-2" />
                                  Hide Ingredients
                                </>
                              ) : (
                                <>
                                  <ChevronDown className="w-4 h-4 mr-2" />
                                  Show Ingredients ({ingredients.length})
                                </>
                              )}
                            </Button>

                            {isExpanded && (
                              <div className="space-y-2">
                                <div className="max-h-40 overflow-y-auto">
                                  <div className="space-y-1">
                                    {ingredients.map((ingredient, index) => (
                                      <div
                                        key={index}
                                        className="text-sm p-2 bg-gray-50 rounded border-l-2 border-green-200"
                                      >
                                        {ingredient}
                                      </div>
                                    ))}
                                  </div>
                                </div>

                                <Button
                                  onClick={() =>
                                    addToCart(
                                      ingredients,
                                      recipe.id,
                                      recipe.title
                                    )
                                  }
                                  size="sm"
                                  className="w-full bg-green-600 hover:bg-green-700"
                                >
                                  <ShoppingCart className="w-4 h-4 mr-2" />
                                  Add All Ingredients to Cart
                                </Button>
                              </div>
                            )}
                          </div>
                        </CardContent>
                      </Card>
                    );
                  })}
                </div>
              </CardContent>
            </Card>
          </div>
        )}
      </div>
    </div>
  );
}
