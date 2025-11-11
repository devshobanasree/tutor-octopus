const stripe = require("stripe")("sk_test_51PAXkMSGoMPFaHdYVwKMjrle2LDq21ATUSIL3ieTf5PKSGhVjTVSBSAaW1l7RGor5bETQZgmKlq3I2OzrszMZurD00bVtrJNbR");
const ProductPrice = require("../Models/ProductPriceModel");
const Subscription = require("../Models/SubscriptionModal"); // Import the Subscription model



//Create a subscription for update the stripe payment plaform directly

exports.CreateProduct = async (req, res) => {
  try {
    const { type, quizzes, students, documents, events, exams, assignment, price,interval } = req.body;

    // Create the product in Stripe
    

    const checkProduct=await ProductPrice.findOne({"product.name":type});
    if(checkProduct){
      return res.status(404).send({
        message:'this product already exist',
        success:false
      })
    }
    const product = await stripe.products.create({
      name: type,
      description: `
        Lorem ipsum dolor sit amet, consectetur adipiscing elit, 
        sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. 
        Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris 
        nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in 
        reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla 
        pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa 
        qui officia deserunt mollit anim id est laborum.
      `,
      metadata: {
        quizzes: quizzes?.toString(),
        students: students?.toString(),
        documents: documents?.toString(),
        events: events?.toString(),
        exams: exams?.toString(),
        assignment: assignment?.toString(),
      },
    });

    // Create price for the product
    const priceData = await stripe.prices.create({
      unit_amount: price, // Convert to cents for Stripe
      currency: 'eur',
      product: product.id,
      recurring: {
        interval: interval || 'month', // Default to monthly if not provided
      },
    });

    // Save to MongoDB
    const productPriceData = new ProductPrice({
      product: {
        id: product.id,
        object: product.object,
        active: product.active,
        attributes: product.attributes,
        created: product.created,
        default_price: product.default_price,
        description: product.description,
        images: product.images,
        livemode: product.livemode,
        marketing_features: product.marketing_features,
        metadata: product.metadata,
        name: product.name,
        package_dimensions: product.package_dimensions,
        shippable: product.shippable,
        statement_descriptor: product.statement_descriptor,
        tax_code: product.tax_code,
        type: product.type,
        unit_label: product.unit_label,
        updated: product.updated,
        url: product.url,

      },
      priceData: {
        id: priceData.id,
        object: priceData.object,
        active: priceData.active,
        billing_scheme: priceData.billing_scheme,
        created: priceData.created,
        currency: priceData.currency,
        custom_unit_amount: priceData.custom_unit_amount,
        livemode: priceData.livemode,
        lookup_key: priceData.lookup_key,
        metadata: priceData.metadata,
        nickname: priceData.nickname,
        product: priceData.product,
        recurring: priceData.recurring,
        tax_behavior: priceData.tax_behavior,
        tiers_mode: priceData.tiers_mode,
        transform_quantity: priceData.transform_quantity,
        type: priceData.type,
        unit_amount: priceData.unit_amount,
        unit_amount_decimal: priceData.unit_amount_decimal,

      }
    });

    await productPriceData.save();

    return res.status(200).send({
      success: true,
      message: "Product created and stored successfully",
      product,
      priceData,
    });
  } catch (err) {
    return res.status(500).send({
      message: err.message || "Internal Server Error",
      success: false,
    });
  }
};





//Update api 
exports.UpdateProduct = async (req, res) => {
  try {
    const { productId, type, quizzes, students, documents, events, exams, assignment, price } = req.body;

    // Update the product in Stripe

    if(!productId){
      return res.status(404).send({
        message:"productId is required"
      })
    }
    const updatedProduct = await stripe.products.update(productId, {
      name: type,
      description: `
        Lorem ipsum dolor sit amet, consectetur adipiscing elit, 
        sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. 
        Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris 
        nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in 
        reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla 
        pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa 
        qui officia deserunt mollit anim id est laborum.
      `,
      metadata: {
        quizzes: quizzes?.toString(),
        students: students?.toString(),
        documents: documents?.toString(),
        events: events?.toString(),
        exams: exams?.toString(),
        assignment: assignment?.toString(),
      },
    });

    // If price is provided, update the price
    let updatedPrice;
    if (price) {
      updatedPrice = await stripe.prices.create({
        unit_amount: price * 100, // Convert to cents for Stripe
        currency: 'eur',
        product: productId,
      });
    }

    return res.status(200).send({
      success: true,
      message: "Product updated successfully",
      updatedProduct,
      updatedPrice,
    });
  } catch (err) {
    return res.status(500).send({
      message: err.message || "Internal Server Error",
      success: false,
    });
  }
};



//Read all the products
exports.GetAllProducts = async (req, res) => {
  try {
    const productsResponse = await stripe.products.list({ limit: 100,active:true});
    const products = productsResponse.data;

    // Fetch prices and map them with corresponding products
    const pricesResponse = await stripe.prices.list({ limit: 100 });
    const prices = pricesResponse.data;

    // Map prices to products by product ID
    const productsWithPrices = products.map((product) => {
      const productPrices = prices.filter((price) => price.product === product.id);
      return {
        ...product,
        prices: productPrices, // Attach price data to the product
      };
    });

    return res.status(200).send({
      success: true,
      products: productsWithPrices,
    });
  } catch (err) {
    return res.status(500).send({
      message: err.message || "Failed to fetch products",
      success: false,
    });
  }
};




//Delete a product
exports.DeleteProduct = async (req, res) => {
  try {
    const { productId } = req.body;

    // Archive the product in Stripe (Stripe doesn't fully delete products)
    const deletedProduct = await stripe.products.update(productId, {
      active: false,
    });

    return res.status(200).send({
      success: true,
      message: "Product deleted successfully",
      deletedProduct,
    });
  } catch (err) {
    return res.status(500).send({
      message: err.message || "Internal Server Error",
      success: false,
    });
  }
};




// Create a new subscription (POST API)
exports.createSubscription = async (req, res) => {
  try {
    const { type, quizzes, students, documents, events, exams,assignment } = req.body;

    // Validate unique type
    const existingSubscription = await Subscription.findOne({ type });
    if (existingSubscription) {
      return res.status(400).json({
        success: false,
        message: `Subscription type "${type}" already exists.`,
      });
    }

    const subscription = new Subscription({
      type,
      quizzes,
      students,
      documents,
      events,
      exams,
      assignment
    });

    const savedSubscription = await subscription.save();

    res.status(201).json({
      success: true,
      message: "Subscription created successfully.",
      data: savedSubscription,
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      message: "Failed to create subscription.",
      error: err.message,
    });
  }
};

// Get all subscriptions (GET API)
exports.getAllSubscriptions = async (req, res) => {
  try {
    const subscriptions = await Subscription.find(); // Fetch all subscriptions

    res.status(200).json({
      success: true,
      message: "Subscriptions fetched successfully.",
      data: subscriptions,
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      message: "Failed to fetch subscriptions.",
      error: err.message,
    });
  }
};

// Update a subscription by type (PUT API)
exports.updateSubscription = async (req, res) => {
  try {
    const { type } = req.params; // Get type from request parameters
    const { quizzes, students, documents, events, exams, logo,assignment } = req.body;

    // Find and update the subscription by type
    const updatedSubscription = await Subscription.findOneAndUpdate(
      { type },
      { quizzes, students, documents, events, exams, logo ,assignment},
      { new: true, runValidators: true } // Return the updated document and run validators
    );

    if (!updatedSubscription) {
      return res.status(404).json({
        success: false,
        message: `Subscription type "${type}" not found.`,
      });
    }

    res.status(200).json({
      success: true,
      message: "Subscription updated successfully.",
      data: updatedSubscription,
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      message: "Failed to update subscription.",
      error: err.message,
    });
  }
};
