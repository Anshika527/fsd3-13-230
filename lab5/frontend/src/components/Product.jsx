import React from "react";

export const Product = ({ price, thumbnail, rating, title }) => {
  return (
    <article className="group max-w-xs overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm transition hover:shadow-md">
      <div className="aspect-square w-full overflow-hidden bg-slate-100">
        <img
          src={thumbnail}
          alt={title}
          className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
        />
      </div>

      <div className="space-y-2 p-4">
        <h3 className="line-clamp-2 text-base font-semibold text-slate-900">
          {title}
        </h3>

        <div className="flex items-center justify-between pt-1">
          <span className="text-lg font-bold text-slate-900">
            ₹{Number(price).toLocaleString("en-IN")}
          </span>

          <span className="inline-flex items-center gap-1 rounded-md bg-amber-50 px-2 py-1 text-xs font-semibold text-amber-700 ring-1 ring-amber-600/20">
            <span>★</span>
            <span>{rating}</span>
          </span>
        </div>
      </div>
    </article>
  );
};

export default Product;
