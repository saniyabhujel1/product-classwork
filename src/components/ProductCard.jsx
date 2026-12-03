import Handlebars from "handlebars";

// Register custom currency helper
Handlebars.registerHelper("formatCurrency", function (price) {
  return "$" + Number(price).toFixed(2);
});

function ProductCard({ product }) {
  if (!product) {
    return null;
  }

  const productTemplate = `
    <div class="product-card">

      <img
        src="{{thumbnail}}"
        alt="{{title}}"
        class="product-image"
      />

      <h2>{{title}}</h2>

      <p class="brand">
        Brand: {{brand}}
      </p>

      <p class="price">
        Price: {{formatCurrency price}}
      </p>

      <p class="discount">
        Discount: {{discountPercentage}}%
      </p>

      <div class="tags">
        <h3>Product Tags</h3>

        {{#each tags}}
          <span class="{{#if @first}}first-tag{{else}}tag{{/if}}">
            {{this}}
          </span>
        {{/each}}

      </div>

    </div>
  `;

  const template = Handlebars.compile(productTemplate);
  const html = template(product);

  return (
    <div dangerouslySetInnerHTML={{ __html: html }} />
  );
}

export default ProductCard;